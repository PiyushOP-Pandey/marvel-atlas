// Counts come from the catalogue. Split seasons retain their episode numbers.
function units(e) {
  const range = e.title.match(/• E(\d+)–(\d+)/);
  const count = e.title.match(/(\d+) (episodes|shorts|clips)/);
  if (!range && !count) return [];
  const start = range ? Number(range[1]) : 1;
  const end = range ? Number(range[2]) : Number(count[1]);
  return Array.from({ length: end - start + 1 }, (_, i) => i + start);
}
function cleanedExtras(raw, entries) {
  const ratings = {},
    parts = {};
  for (const e of entries) {
    const r = raw.ratings?.[e.id];
    if (Number.isInteger(r) && r > 0 && r < 6) ratings[e.id] = r;
    const list = raw.parts?.[e.id];
    if (Array.isArray(list)) {
      const valid = units(e).filter((n) => list.includes(n));
      if (valid.length && valid.length < units(e).length) parts[e.id] = valid;
    }
  }
  return {
    ratings,
    parts,
    type: ["cinema", "classic", "large"].includes(raw.type)
      ? raw.type
      : "cinema",
  };
}
function watchedParts(e) {
  return done(e) ? units(e) : st.parts[e.id] || [];
}
function underway(e) {
  return !done(e) && Boolean(st.parts[e.id]?.length);
}
function timeLeft(a) {
  return Math.round(
    a.reduce(
      (m, e) =>
        m +
        (done(e)
          ? 0
          : underway(e)
            ? e.minutes * (1 - st.parts[e.id].length / units(e).length)
            : e.minutes),
      0,
    ),
  );
}
function epLabel(e) {
  return e.title.includes("shorts")
    ? "Short"
    : e.title.includes("clips")
      ? "Clip"
      : "Episode";
}
function partialLine(e) {
  if (!underway(e)) return "";
  const a = units(e),
    d = watchedParts(e);
  return `<small class="partline">${d.length}/${a.length} complete · Next ${epLabel(e).toLowerCase()} ${a.find((n) => !d.includes(n))}</small>`;
}
function episodePanel(e) {
  const a = units(e),
    d = watchedParts(e);
  if (!a.length) return "";
  const label = epLabel(e),
    next = a.find((n) => !d.includes(n));
  return `<section class="parts"><div class="partHead"><h3>${label} tracker</h3><span>${d.length} / ${a.length}</span></div>
 ${bar(d.length, a.length)}
 <p>${next ? "Next up · " + label + " " + next : "All complete"}${/S\d+–\d+/.test(e.title) ? " · Counted across seasons" : ""}</p>
 <div class="unitGrid">${a.map((n) => `<button data-action="episode:${e.id},${n}" aria-label="${label} ${n}" aria-pressed="${d.includes(n)}">${d.includes(n) ? icon("check") : ""}${two(n)}</button>`).join("")}</div></section>`;
}
function ratePanel(e) {
  const r = st.ratings[e.id] || 0;
  return `<div class="rate"><h3>My rating</h3><div class="ratingBtns">${[1, 2, 3, 4, 5].map((n) => `<button data-action="rate:${e.id},${n}" aria-label="Rate ${n} out of 5" aria-pressed="${r === n}" class="${r >= n ? "gold" : ""}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3 6.3 7 1-5 5 1.2 7L12 18l-6.2 3.3L7 14.3l-5-5 7-1Z"/></svg></button>`).join("")}</div>${r ? btn("Clear", "rate:" + e.id + ",0", "clearRate") : ""}</div>`;
}
function editStory(k, v) {
  const [id, n] = v.split(",").map(Number),
    e = entry(id);
  if (k === "episode") {
    const was = done(e),
      d = watchedParts(e),
      now = d.includes(n) ? d.filter((x) => x !== n) : [...d, n];
    const complete = now.length === units(e).length;
    if (complete !== was) toggle(id);
    if (complete || !now.length) delete st.parts[id];
    else st.parts[id] = now;
  } else if (n) st.ratings[id] = n;
  else delete st.ratings[id];
  save();
  const note = $("#note").value,
    top = dialog.scrollTop;
  refresh();
  detail(id);
  $("#note").value = note;
  dialog.scrollTop = top;
  dialog
    .querySelector('[data-action="' + k + ":" + id + "," + (n || 1) + '"]')
    ?.focus({ preventScroll: true });
}
function typeSelector() {
  return `<div class="settingrow"><label>Typography</label><div class="types">${[
    ["cinema", "Cinema", "Anton & Manrope"],
    ["classic", "Classic", "Barlow & Inter"],
    ["large", "Large text", "Larger reading size"],
  ]
    .map(
      ([key, name, desc]) =>
        `<button class="type-${key}" data-action="type:${key}" aria-pressed="${key === st.type}"><b>${name}</b><small>${desc}</small></button>`,
    )
    .join("")}</div></div>`;
}
const nightCollections = [
  ["all", "All stories", null],
  [
    "beginnings",
    "First adventures",
    [1, 2, 5, 7, 18, 26, 38, 44, 51, 63, 79, 82, 85, 92, 99, 103, 109, 149],
  ],
  [
    "team",
    "Team-ups",
    [
      8, 18, 23, 33, 43, 47, 54, 58, 65, 90, 103, 105, 109, 110, 127, 131, 147,
      149,
    ],
  ],
  [
    "cosmic",
    "Cosmic journeys",
    [5, 13, 18, 38, 43, 47, 54, 63, 65, 80, 118, 120, 125, 127, 131, 149],
  ],
  [
    "spider",
    "Spider stories",
    [44, 68, 69, 82, 83, 84, 85, 86, 90, 92, 93, 94, 95, 156],
  ],
  ["mcu", "MCU films", null],
  ["saved", "My list", null],
];
let night = { time: 150, group: "all", unseen: true, choice: 1 };
function candidates() {
  const [, , ids] = nightCollections.find((x) => x[0] === night.group);
  return E.filter(
    (e) =>
      !e.mature &&
      e.minutes > 0 &&
      e.minutes <= night.time &&
      (!night.unseen || !done(e)) &&
      (!ids || ids.includes(e.id)) &&
      (night.group !== "saved" || faved(e)) &&
      (night.group !== "mcu" || e.kind === "FILM"),
  );
}
function pickNight(change = false) {
  const eligible = candidates();
  let e = eligible.find((x) => x.id === night.choice);
  if (!e || change) {
    const rest = eligible.filter((item) => item.id !== night.choice);
    e = rest[Math.floor(Math.random() * rest.length)] || eligible[0];
    night.choice = e?.id;
  }
  if (!e)
    return `<div class="nightEmpty"><h2>No matches yet</h2><p>Try a longer time or another collection.</p>${btn("Reset to 150 min · All stories", "nightReset", "primary")}</div>`;
  const feature = spotlights.find((s) => s[0] === e.id);
  return `<div class="nightArt">${img(art(e))}</div><div class="nightPick">
 <button class="nightCover" data-action="detail:${e.id}" aria-label="Open ${esc(e.title)}">${cover(e)}</button>
 <div><div class="eyebrow">Tonight’s pick</div><h2>${esc(short(e))}</h2><div class="meta">${esc(e.year)}<i></i>${fmt(e.minutes)}<i></i>${esc(names[e.kind])}</div>
 <p>${esc(feature?.[2] || safeSummary(e))}</p>
 <div class="actions">${btn("View details", "detail:" + e.id, "primary")}${btn(icon(faved(e) ? "check" : "plus") + (faved(e) ? "Saved" : "My list"), "favorite:" + e.id)}</div>
 <div class="again">${eligible.length > 1 ? btn("Pick another", "shuffle", "link") : ""}<small>${eligible.length} ${eligible.length === 1 ? "match" : "matches"} · ${night.time - e.minutes} min spare</small></div></div></div>`;
}
function cinema() {
  return (
    header(
      "Personal screening",
      "Movie night",
      "Choose a collection and how much time you have. Each pick fits the full runtime of one catalogue entry.",
    ) +
    `
 <div class="nightFilters"><label>Time available<select id="duration">${[15, 30, 60, 90, 120, 150, 180, 210, 240].map((t) => `<option value="${t}" ${night.time === t ? "selected" : ""}>${t} minutes</option>`).join("")}</select></label>
 <label>Collection<select id="collection">${nightCollections.map(([k, v]) => `<option value="${k}" ${night.group === k ? "selected" : ""}>${v}</option>`).join("")}</select></label>
 <label class="unseen"><input type="checkbox" id="unseen" ${night.unseen ? "checked" : ""}>Hide watched</label></div>
 <section id="pick" aria-live="polite">${pickNight()}</section>
 <p class="footnote">Uses the runtimes in your atlas and skips entries flagged for mature themes. Check local age ratings.</p>
 ${section("", "Pick a collection")}<div class="collections">${nightCollections
   .slice(1, 5)
   .map(
     ([k, t], i) =>
       `<button data-action="collection:${k}" aria-pressed="${night.group === k}">${img(["b1", "b8", "b18", "b90"][i])}<span>${t}</span></button>`,
   )
   .join("")}</div>`
  );
}
function nightBindings() {
  $("#duration").onchange = (e) => {
    night.time = Number(e.target.value);
    updatePick();
  };
  $("#collection").onchange = (e) => {
    night.group = e.target.value;
    updatePick();
  };
  $("#unseen").onchange = (e) => {
    night.unseen = e.target.checked;
    updatePick();
  };
}
function updatePick(shuffle = false) {
  $("#pick").innerHTML = pickNight(shuffle);
  $("#collection").value = night.group;
  $("#duration").value = night.time;
  $("#unseen").checked = night.unseen;
  document
    .querySelectorAll(".collections button")
    .forEach((el) =>
      el.setAttribute(
        "aria-pressed",
        el.dataset.action === "collection:" + night.group,
      ),
    );
}
const tabs = ["Saved", "In progress", "Rated", "History", "Notes"];
let tabId = 0;
function libraryPage() {
  let grouped = [
    st.favorites.map(entry),
    E.filter(underway),
    E.filter((e) => st.ratings[e.id]).sort(
      (a, b) => st.ratings[b.id] - st.ratings[a.id],
    ),
    st.watched.map(entry).reverse(),
    E.filter((e) => st.notes[e.id]?.trim()),
  ];
  const a = grouped[tabId],
    empty = [
      "Use the plus or bookmark to save a title.",
      "Tick an episode on any series to track it here.",
      "Choose stars in a title’s details to see your favourites ranked.",
      "Mark a title watched to see it here.",
      "Save a personal note on a title to find it here.",
    ];
  return (
    header(
      "Personal atlas",
      "My list",
      "Your saves, episode progress and viewing history on this browser.",
    ) +
    `<div class="savetabs">${tabs.map((t, i) => `<button data-action="savetab:${i}" aria-pressed="${tabId === i}">${t} <span>${grouped[i].length}</span></button>`).join("")}</div>
 ${a.length ? `<div class="grid movies">${a.map((e) => `<div>${card(e)}${tabId === 4 ? `<p class="notePeek">${esc(st.notes[e.id])}</p>` : tabId === 3 && Number.isFinite(Date.parse(st.dateLog[e.id])) ? `<small>${new Date(st.dateLog[e.id]).toLocaleDateString()}</small>` : ""}</div>`).join("")}</div>` : `<div class="libraryEmpty"><h2>${tabs[tabId]}</h2><p>${empty[tabId]}</p></div>`}
 <div class="actions">${btn("Browse titles", "nav:watch", "primary")}${btn("My progress", "nav:journey")}${btn("Movie night", "nav:night")}</div>`
  );
}

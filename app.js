"use strict";
const {
  entries: E,
  chapters: C,
  archive: A,
  future: F,
  cuts: U,
  sources: S,
} = window.ATLAS;
const $ = (s) => document.querySelector(s),
  esc = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
const baseKey =
  "multiverse-atlas-v1@" + location.pathname.replace(/index[.]html$/, "");
let profileInfo = readProfiles(),
  key = profileKey(profileInfo.current);
const defaults = () => ({
  type: "cinema",
  lang: "en",
  protect: true,
  sound: false,
  ratings: {},
  parts: {},
  watched: [],
  favorites: [],
  notes: {},
  route: "modern",
  theme: "red",
  hours: 1,
  secret: false,
  quiz: {},
  dateLog: {},
});
let st = defaults(),
  storageOK = true;
try {
  const x = JSON.parse(
    localStorage.getItem(key) ||
      (profileInfo.current === 0 && location.pathname === "/"
        ? localStorage.getItem("multiverse-atlas-v1")
        : null) ||
      "null",
  );
  if (x) st = { ...st, ...clean(x) };
} catch (e) {
  storageOK = false;
}
function clean(x) {
  const ids = (a) =>
    Array.isArray(a)
      ? [...new Set(a.filter((i) => Number.isInteger(i) && i >= 1 && i <= 175))]
      : [];
  let n = {};
  for (const [k, v] of Object.entries(x.notes || {}))
    if (/^\d+$/.test(k) && typeof v === "string") n[k] = v.slice(0, 10000);
  return {
    ...cleanedExtras(x, E),
    watched: ids(x.watched),
    favorites: ids(x.favorites),
    notes: n,
    route: ["modern", "films", "defenders", "connected", "full"].includes(
      x.route,
    )
      ? x.route
      : "modern",
    lang: x.lang === "hi" ? "hi" : "en",
    protect: x.protect !== false,
    sound: x.sound === true,
    theme: Object.keys(themeNames).includes(x.theme) ? x.theme : "red",
    hours: Math.min(8, Math.max(0.25, Number(x.hours) || 1)),
    secret: x.secret === true,
    quiz: x.quiz && typeof x.quiz === "object" ? x.quiz : {},
    dateLog: x.dateLog && typeof x.dateLog === "object" ? x.dateLog : {},
  };
}
function save() {
  try {
    localStorage.setItem(key, JSON.stringify(st));
    storageOK = true;
  } catch (e) {
    storageOK = false;
    toast("Local storage unavailable. Export a backup before closing.");
  }
}
const routes = [
  ["films", "MCU films only", (e) => e.kind === "FILM"],
  ["modern", "Modern MCU", (e) => ["FILM", "MCU TV", "SHORT"].includes(e.kind)],
  [
    "defenders",
    "Modern + Defenders",
    (e) => ["FILM", "MCU TV", "SHORT", "DEF TV"].includes(e.kind),
  ],
  ["connected", "Interconnected multiverse", (e) => e.chapter <= 10],
  ["full", "Full timed catalogue", (e) => true],
];
const names = {
  FILM: "MCU film",
  SHORT: "Story short / special",
  "MCU TV": "MCU series",
  "DEF TV": "Defenders TV",
  "LEG TV": "Legacy TV",
  "ALT FILM": "Alternate film",
  "ALT ANI": "Alternate animation",
  EXTRA: "Bonus / promo",
};
const route = (r = st.route) => E.filter(routes.find((x) => x[0] === r)[2]),
  sum = (a) => a.reduce((x, e) => x + e.minutes, 0),
  done = (e) => st.watched.includes(e.id),
  faved = (e) => st.favorites.includes(e.id),
  fmt = (m) => `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, "0")}m`,
  hours = (m) => (m / 60).toFixed(1) + "h",
  pad = (i) => String(i).padStart(3, "0"),
  entry = (i) => E.find((e) => e.id === +i),
  pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const bar = (a, b) =>
  `<div class="progress" role="progressbar" aria-valuenow="${pct(a, b)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct(a, b)}%"></span></div>`;
const label = (s) => `<span class="tag">${esc(s)}</span>`;
const btn = (text, action, extra = "") =>
  `<button class="${extra || "secondary"}" data-action="${action}">${text}</button>`;
let filter = {
    q: "",
    kind: "all",
    chapter: "all",
    status: "all",
    routeOnly: false,
    page: 1,
  },
  archiveQ = "",
  active = "home",
  lastFocus = null,
  toastTimer;
const dialog = $("#dialog"),
  main = $("#main");
document.body.dataset.theme = st.theme;
document.body.dataset.type = st.type;
function toast(t) {
  if (dialog.open) dialog.append($("#toast"));
  else document.body.append($("#toast"));
  $("#toast").textContent = t;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 3000);
}
const icons = {
  ...v4Icons,
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  right: '<path d="m9 5 7 7-7 7"/>',
  left: '<path d="m15 5-7 7 7 7"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  play: '<path fill="currentColor" stroke="none" d="M5 3.6Q5 2 6.5 2.9l14 8.1q1.6 1 0 2l-14 8.1Q5 22 5 20.4Z"/>',
  save: '<path d="M5 21V4q0-1 1-1h12q1 0 1 1v17l-7-4.5Z"/>',
  plus: '<path d="M4 12h16M12 4v16"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.6"/><path d="m16 16 5 5"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  menu: '<path d="M2 5h20M2 12h20M2 19h20"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  grid: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/>',
  list: '<path d="M8 5h13M8 12h13M8 19h13M3 5h.6M3 12h.6M3 19h.6"/>',
  external: '<path d="M6 18 18 6M7 6h11v11"/>',
};
const icon = (k) =>
  `<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${icons[k]}</svg>`;
const tool = (name, title, act, cls = "circle") =>
  `<button class="${cls}" aria-label="${esc(title)}" title="${esc(title)}" data-action="${act}">${icon(name)}</button>`;
const aliases = {
  14: 12,
  17: 12,
  19: 12,
  21: 12,
  24: 12,
  27: 12,
  29: 20,
  30: 12,
  31: 22,
  32: 25,
  34: 12,
  36: 12,
  40: 12,
  50: 12,
  53: 28,
  55: 12,
  57: 37,
  59: 42,
  60: 22,
  61: 49,
  62: 48,
  64: 56,
  66: 12,
  67: 28,
  71: 49,
  72: 12,
  89: 70,
  129: 121,
  130: 76,
  132: 78,
  143: 78,
  153: 146,
  155: 135,
};
const poster = (e) => {
  const n = "p" + (aliases[e.id] || e.id);
  return media.includes(n) ? n : null;
};
const art = (e) =>
  [70, 89].includes(e.id)
    ? "b68"
    : e.id === 136
      ? "b135"
      : media.includes("b" + (aliases[e.id] || e.id))
        ? "b" + (aliases[e.id] || e.id)
        : chapterImages[e.chapter - 1];
const short = (e) => e.title.replace(/ \(\d+ (episodes|clips|shorts).*?\)/, "");
const two = (n) => String(n).padStart(2, "0");
const pageNames = {
  home: "Home",
  watch: "Watch order",
  chapters: "Chapters",
  characters: "Characters",
  map: "Multiverse",
  road: "Doomsday",
  future: "Release calendar",
  archive: "Deep archive",
  vault: "Collector’s vault",
  journey: "My progress",
  list: "My list",
  credits: "Art & credits",
  night: "Movie night",
  guide: "Beginner guide",
  compare: "Compare characters",
  trailers: "Trailer room",
  shared: "Shared picks",
};
const pages = Object.keys(pageNames);
let slide = 0,
  branch = 0,
  layout = "grid",
  sort = "order",
  heroTouch = null,
  back = [],
  view = null;
const link = (k) => `<a href="#${k}" data-page="${k}">${pageNames[k]}</a>`;
$("#mast").innerHTML = masthead();
$("#mobileNav").innerHTML = mobileNav();
$(".burger").setAttribute("aria-controls", "more");
$(".burger").setAttribute("aria-expanded", "false");
$("#closeDialog").innerHTML = icon("close");
function menus(id) {
  for (let el of document.querySelectorAll(".dropdown")) {
    el.hidden = el.id !== id || !el.hidden;
    document
      .querySelectorAll('[aria-controls="' + el.id + '"]')
      .forEach((t) => t.setAttribute("aria-expanded", !el.hidden));
  }
}
function go(p) {
  menus();
  if (dialog.open) closeDialog();
  if (location.hash === "#" + p) {
    render();
    window.scrollTo(0, 0);
  } else location.hash = p;
}
function header(k, title, desc) {
  return `<div class="pagehead"><div class="eyebrow">${k}</div><h1>${title}</h1><p>${desc}</p></div>`;
}
function section(k, title, desc = "", right = "") {
  return `<div class="sectionhead"><div><h2>${title}</h2>${desc ? `<p>${desc}</p>` : ""}</div>${right}</div>`;
}
function rail(title, content, to, id, cls = "") {
  return `<section class="shelf" aria-label="${title}">${section("", title, "", `<div class="controls">${to ? btn("View all", "nav:" + to, "link") : ""}${tool("left", "Previous " + title, "scroll:-" + id)}${tool("right", "Next " + title, "scroll:" + id)}</div>`)}<div id="${id}" class="rail ${cls}">${content}</div></section>`;
}
function chapterCards(a) {
  return a
    .map((c) => {
      const rows = E.filter((e) => e.chapter === c.id),
        n = rows.filter(done).length;
      return `<button class="chapter ch${c.id}" data-action="chapter:${c.id}" aria-label="Chapter ${c.id} ${c.name}, ${n} of ${rows.length} watched">${img(chapterImages[c.id - 1])}<span class="chbody"><small>Chapter ${two(c.id)}</small><b>${esc(c.name)}</b><span class="sub">${rows.length} titles · ${hours(sum(rows))}</span>${bar(n, rows.length)}</span></button>`;
    })
    .join("");
}
function personCard([id, name, alias]) {
  return `<button class="person" data-action="person:${id}">${img(id === 52 ? "f52" : "h" + id)}<span><b>${esc(name)}</b><small>${esc(alias)}</small></span></button>`;
}
function bookmark(e) {
  return `<button class="pin ${faved(e) ? "saved" : ""}" data-action="favorite:${e.id}" aria-label="${faved(e) ? "Remove from" : "Add to"} my list · ${esc(e.title)}" aria-pressed="${faved(e)}">${icon("save")}</button>`;
}
function cover(e) {
  if ([70, 89, 136].includes(e.id))
    return `<span class="fanPoster fp${e.id}"><strong>${e.id === 136 ? "What If…?" : "The Daily Bugle"}<small>${e.id === 136 ? "An immersive story" : e.id === 70 ? "Season one" : "Season two"}</small></strong></span>`;
  return poster(e)
    ? img(poster(e))
    : `<span class="noart">${img(art(e))}<strong>${esc(short(e))}</strong></span>`;
}
function card(e, number = false) {
  return `<article class="movie"><button data-action="detail:${e.id}"><span class="poster">${cover(e)}${st.ratings[e.id] ? `<span class="rated">★ ${st.ratings[e.id]}</span>` : ""}${done(e) ? '<span class="seen">' + icon("check") + " Watched</span>" : ""}</span><b>${number ? "<em>" + pad(e.id) + "</em> " : ""}${esc(short(e))}</b><small>${esc(e.year)} · ${fmt(e.minutes)}${e.mature ? " · Rating check" : ""}</small>${partialLine(e)}</button>${bookmark(e)}</article>`;
}
function dots() {
  return spotlights
    .map(
      ([id], i) =>
        `<button data-action="slide:${i}" aria-label="Show ${esc(entry(id).title)}" aria-pressed="${i === slide}"></button>`,
    )
    .join("");
}
function showSlide(i) {
  slide = (i + spotlights.length) % spotlights.length;
  $(".scene").innerHTML = slides();
  if (window.scrollY > 0 && window.scrollY < innerHeight) window.scrollTo(0, 0);
  document
    .querySelectorAll(".dots button")
    .forEach((b, n) => b.setAttribute("aria-pressed", n === slide));
  document
    .querySelectorAll(".previews button")
    .forEach((b, n) => b.setAttribute("aria-pressed", n === slide));
  $("#count").textContent = two(slide + 1);
}
function roadBanner() {
  return `<section class="promo">${img("bdoom")}<div><div class="eyebrow">Multiverse primer</div><h2>Road to Doomsday</h2><p>Six stories that explain variants, incursions and the worlds on a collision course.</p>${btn("Explore the guide ", "nav:road", "primary")}</div></section>`;
}
function routePage() {
  let a = route(),
    d = a.filter(done),
    rem = a.filter((e) => !done(e)),
    next =
      rem.find((e) => underway(e) && !e.mature) || rem.find((e) => !e.mature);
  return (
    header(
      "Personal atlas",
      "My progress",
      "Select a viewing route and plan at your own pace. Progress carries across routes.",
    ) +
    `<div class="pair"><div class="panel"><div class="eyebrow">${esc(routes.find((r) => r[0] === st.route)[1])}</div><h2>${pct(d.length, a.length)}% complete</h2>${bar(d.length, a.length)}<p>${d.length} of ${a.length} titles · ${hours(sum(a) - timeLeft(a))} watched · ${hours(timeLeft(a))} left</p>
 ${next ? "<h3>Up next</h3>" + story(next) : "<p>No unflagged titles remaining.</p>"}
 <div class="actions">${btn("My route ", "filterroute:" + st.route, "primary")}${btn("Watched titles", "saved:watched")}</div></div>
 <div class="panel"><h3>Watch routes</h3>${routes.map((r) => `<button class="route-option ${st.route === r[0] ? "active" : ""}" data-action="route:${r[0]}"><span>${esc(r[1])}</span><span>${hours(sum(route(r[0])))}</span></button>`).join("")}
 <div class="planner"><label for="daily">Hours per day</label><input id="daily" type="number" min="0.25" max="8" step="0.25" value="${st.hours}"><strong id="days">${Math.ceil(timeLeft(a) / 60 / st.hours)} days</strong></div></div></div>
 <div class="callout">Time estimates assume equal episode lengths within each entry. Up next skips flagged titles. Check local age ratings.</div><div class="actions">${btn("My list", "nav:list")}${btn("Personal notes", "saved:notes")}${btn("Settings & backup", "settings")}</div>`
  );
}
function watch() {
  const options = (id, values, description) =>
    `<select aria-label="${description}" id="${id}">${values.map(([k, v]) => `<option value="${k}" ${(id === "sort" ? sort : filter[id]) === String(k) ? "selected" : ""}>${esc(v)}</option>`).join("")}</select>`;
  return (
    header(
      "175 titles · 11 chapters",
      "Watch order",
      "Follow the numbered path or narrow it down by chapter, format and progress.",
    ) +
    `<div class="chiprow">${btn("All titles", "allroute", !filter.routeOnly ? "chip active" : "chip")}${routes.map((r) => btn(esc(r[1]), "filterroute:" + r[0], filter.routeOnly && st.route === r[0] ? "chip active" : "chip")).join("")}</div><div class="filters"><input id="q" type="search" placeholder="Search the catalogue" aria-label="Search watch order" value="${esc(filter.q)}">
 ${options("kind", [["all", "All formats"], ...Object.entries(names)], "Format")}
 ${options("chapter", [["all", "All chapters"], ...C.map((c) => [c.id, c.id + ". " + c.name])], "Chapter")}
 ${options(
   "status",
   [
     ["all", "Any status"],
     ["unwatched", "Unwatched"],
     ["partial", "In progress"],
     ["rated", "Rated"],
     ["watched", "Watched"],
     ["favorites", "My list"],
     ["notes", "With notes"],
   ],
   "Status",
 )}
 ${options(
   "sort",
   [
     ["order", "Story order"],
     ["year", "Release year"],
     ["short", "Shortest first"],
     ["alpha", "Title A–Z"],
     ["stars", "My top rated"],
   ],
   "Sort order",
 )}</div><div id="tableZone"></div>
 <div class="callout">Some entries are for reference only. Check local age ratings. This fan watch order includes several separate continuities.</div>`
  );
}
function filtered() {
  let q = filter.q.toLowerCase().trim();
  return (filter.routeOnly ? route() : E).filter(
    (e) =>
      (!q || matches(`${e.title} ${e.year} ${e.connection} ${pad(e.id)}`, q)) &&
      (filter.kind === "all" || e.kind === filter.kind) &&
      (filter.chapter === "all" || String(e.chapter) === filter.chapter) &&
      (filter.status === "all" ||
        (filter.status === "watched" && done(e)) ||
        (filter.status === "unwatched" && !done(e)) ||
        (filter.status === "favorites" && faved(e)) ||
        (filter.status === "rated" && st.ratings[e.id]) ||
        (filter.status === "partial" && underway(e)) ||
        (filter.status === "notes" && st.notes[e.id])),
  );
}
function story(e) {
  return `<button class="story" data-action="detail:${e.id}">${poster(e) ? img(poster(e)) : cover(e)}<span><b>${esc(short(e))}</b><small>${esc(e.year)} · ${fmt(e.minutes)}${e.mature ? " · Rating check" : ""}</small>${partialLine(e)}</span>${icon(done(e) ? "check" : "right")}</button>`;
}
function row(e) {
  return `<article class="row">${tool("check", done(e) ? "Undo watched" : "Mark watched", "toggle:" + e.id, "check " + (done(e) ? "on" : ""))}<em>${pad(e.id)}</em>${story(e)}<p>${esc(safeSummary(e))}</p>${bookmark(e)}</article>`;
}
function tableRender() {
  const a = filtered();
  if (sort !== "order")
    a.sort(
      {
        year: (x, y) => parseInt(x.year) - parseInt(y.year),
        short: (x, y) => x.minutes - y.minutes,
        stars: (x, y) => (st.ratings[y.id] || 0) - (st.ratings[x.id] || 0),
        alpha: (x, y) => x.title.localeCompare(y.title),
      }[sort],
    );
  const pages = Math.max(1, Math.ceil(a.length / 24));
  filter.page = Math.max(1, Math.min(filter.page, pages));
  const rows = a.slice(24 * (filter.page - 1), 24 * filter.page);
  $("#tableZone").innerHTML =
    `<div class="filterline"><span>${a.length} results · ${hours(sum(a))} · ${a.filter(done).length} watched</span>${btn("Clear filters", "clear", "link")}${["grid", "list"].map((k) => tool(k, k + " view", "layout:" + k, "plain " + (layout === k ? "chosen" : ""))).join("")}</div>
 ${rows.length ? (layout === "grid" ? `<div class="grid movies">${rows.map((e) => card(e, true)).join("")}</div>` : rows.map(row).join("")) : '<p class="empty">No matches. Try another title or clear your filters.</p>'}
 ${pages > 1 ? `<div class="pagination"><button class="secondary" data-action="page:-1" ${filter.page === 1 ? "disabled" : ""}>Previous</button> ${filter.page} / ${pages} <button class="secondary" data-action="page:1" ${filter.page === pages ? "disabled" : ""}>Next</button></div>` : ""}`;
}
function mapPage() {
  let [name, tag, bg, desc, ids] = branches[branch];
  return (
    header(
      "Multiverse map",
      "Explore universes",
      "Choose a world or story branch to see how it connects to the others.",
    ) +
    `<div class="map"><div class="sky"><button data-action="secret" class="signal" aria-label="Hidden portal signal">616</button>${img("portal")}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${branches
      .slice(1)
      .map((b, i) => `<path d="M50 50 L${coords(i + 1).join(" ")}"/>`)
      .join("")}</svg>
 ${branches.map(([n, t, k], i) => `<button class="orb" data-action="branch:${i}" aria-pressed="${i === branch}" style="left:${coords(i)[0]}%;top:${coords(i)[1]}%">${img(k)}<span>${n}</span></button>`).join("")}</div>
 <div class="panel" aria-live="polite"><div class="eyebrow">${tag}</div><h2>${name}</h2><p>${desc}</p><div class="mini">${ids.map((i) => story(entry(i))).join("")}</div></div></div><div class="callout">The map groups stories for navigation. Street-level stories, for example, can take place on the same Earth as the Avengers.</div>
 ${section("", "Crossover gateways", "See the background stories for each crossover.")}<div class="grid movies">${[90, 118, 130, 135, 141, 157].map((i) => card(entry(i))).join("")}</div>`
  );
}
function coords(n) {
  let angle = ((n - 1) * 2 * Math.PI) / 7;
  return n ? [50 + 37 * Math.sin(angle), 48 - 36 * Math.cos(angle)] : [50, 48];
}
function road() {
  return (
    `<section class="promo feature">${img("bdoom", "", false)}<div><h1>${img("ldoom", "Avengers: Doomsday", false)}</h1><a class="secondary" href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noopener noreferrer">Official trailers</a></div></section>` +
    header(
      "Six stops · " +
        prep.filter(([i]) => done(entry(i))).length +
        " complete",
      "Road to Doomsday",
      "New to the multiverse? These six picks explain the big ideas. This is a fan guide, with no predictions about the plot.",
    ) +
    `<div class="steps">${prep.map(([i, t, p], n) => `<article><button data-action="detail:${i}">${img(poster(entry(i)))}<div><div class="eyebrow">${two(n + 1)} / ${t}</div><h3>${esc(short(entry(i)))}</h3><p>${p}</p></div></button>${tool("check", done(entry(i)) ? "Undo watched" : "Mark watched", "toggle:" + i, "check " + (done(entry(i)) ? "on" : ""))}</article>`).join("")}</div><div class="actions">${btn("Explore universes ", "nav:map", "primary")}${btn("Release calendar", "nav:future")}</div>`
  );
}
function futurePage() {
  return (
    header(
      "Release calendar",
      "Release calendar",
      "Catalogue snapshot from 17 December 2026. Check local listings for current dates and availability.",
    ) +
    F.map(
      ([t, date, copy], i) =>
        `<article class="futurecard panel">${img(["p176", "p144", "p146", "p177", "b65", "p135"][i])}<div><div class="eyebrow">${esc(date)}</div><h3>${esc(t)}</h3><p>${esc(copy)}</p>${!i ? btn("Road to Doomsday ", "nav:road", "link") : ""}</div></article>`,
    ).join("") +
    "<p>Related artwork illustrates entries without a dedicated poster. Future releases are excluded from watch totals.</p>"
  );
}
function archivePage() {
  return (
    header(
      "Deep archive",
      "Beyond the timeline",
      "Explore older TV, animated universes, promotional features and alternate cuts. These are not required for MCU continuity.",
    ) +
    `<div class="archive-search"><input id="archiveSearch" type="search" placeholder="Search archive titles…" aria-label="Search archive" value="${esc(archiveQ)}"></div><div id="archiveResults"></div>`
  );
}
function archiveRender() {
  let q = archiveQ.toLowerCase();
  let groups = [...A, { name: "ALTERNATE CUTS / OPTIONAL REVISITS", items: U }];
  $("#archiveResults").innerHTML = `<div class="archivegrid">${
    groups
      .map((g) => {
        let a = g.items.filter(
          (x) =>
            x.toLowerCase().includes(q) || g.name.toLowerCase().includes(q),
        );
        return a.length
          ? `<section class="panel"><div class="eyebrow">${a.length} catalogue groups</div><h3 style="margin-top:6px">${esc(g.name)}</h3><ul>${a.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></section>`
          : "";
      })
      .join("") || "<p>No matching archive items.</p>"
  }</div><div class="callout">Curated archive, not every episode, commercial, game, dub or fan edit. No archive runtimes are included in the 679.9-hour total. Some titles have mature ratings.</div>`;
}
const stones = [
  ["Space", "#56b9ff", 8],
  ["Mind", "#ffc84c", 23],
  ["Reality", "#ff596c", 13],
  ["Power", "#be82f7", 18],
  ["Time", "#58d7a6", 38],
  ["Soul", "#ff9c57", 54],
];
const quizzes = [
  [
    "Which character is associated with the Time Stone?",
    ["Doctor Strange", "Ant-Man", "Hawkeye"],
    0,
  ],
  ["Which organization appears in Loki?", ["S.W.O.R.D.", "TVA", "Oscorp"], 1],
  [
    "Which team appears in the first Guardians film?",
    ["The Defenders", "Fantastic Four", "Guardians of the Galaxy"],
    2,
  ],
  [
    "Which movie follows Infinity War as an Avengers film?",
    ["Endgame", "Age of Ultron", "Civil War"],
    0,
  ],
];
function vault() {
  let n = st.watched.length;
  let achievements = [
    ["✧", "Initiate", "Mark your first title watched.", n >= 1],
    [
      "◈",
      "Infinity collector",
      "Collect all six stones.",
      stones.every((x) => st.watched.includes(x[2])),
    ],
    [
      "◎",
      "Assembler",
      "Complete chapter 1.",
      E.filter((e) => e.chapter === 1).every(done),
    ],
    ["★", "Archivist", "Save five favourites.", st.favorites.length >= 5],
    [
      "⌁",
      "Story keeper",
      "Write a personal note.",
      Object.values(st.notes).some((x) => x.trim()),
    ],
    ["◇", "Hidden signal", "Discover the portal signal.", st.secret],
  ];
  return (
    header(
      "My collection",
      "Your collector’s vault",
      "Optional milestones and spoiler-light trivia. Enjoy the journey—there is no timer or viewing streak requirement.",
    ) +
    section(
      "ARTIFACTS",
      "Infinity stone collection",
      "Stones unlock from related entries marked watched.",
    ) +
    `<div class="stonegrid">${stones.map((x) => `<div class="stone ${st.watched.includes(x[2]) ? "unlocked" : ""}"><div class="gem" style="--gem:${x[1]}"></div><b>${x[0]}</b><span class="muted">${st.watched.includes(x[2]) ? "Collected" : "Not collected"}</span></div>`).join("")}</div>` +
    section("MILESTONES", "Achievements") +
    `<div class="badgegrid">${achievements.map((x) => `<div class="panel ${x[3] ? "" : "locked"}"><span class="symbol">${x[0]}</span><h3>${x[1]}</h3><p class="muted">${x[2]}</p><span class="tag" style="margin-top:8px">${x[3] ? "UNLOCKED" : "LOCKED"}</span></div>`).join("")}</div>` +
    section(
      "TRIVIA",
      "Marvel knowledge check",
      "Four optional questions. No plot-ending spoilers.",
    ) +
    `<div class="archivegrid">${quizzes.map((q, i) => `<div class="panel"><h3>${esc(q[0])}</h3><div class="quiz">${q[1].map((a, j) => `<button class="secondary ${st.quiz[i] === j ? (j === q[2] ? "correct" : "wrong") : ""}" data-action="quiz:${i},${j}">${esc(a)}</button>`).join("")}</div><p class="muted" style="margin-top:10px">${st.quiz[i] === undefined ? "Choose an answer." : st.quiz[i] === q[2] ? "Correct!" : "Try another answer."}</p></div>`).join("")}</div>` +
    section("PERSONAL COLLECTION", "Favourites & notes") +
    `<div class="actions">${btn("My list", "saved:favorites")}${btn("✎ Open notes", "saved:notes")}</div>`
  );
}
function settings() {
  openDialog(
    `<h2>Settings & backup</h2><p>Your progress stays in this browser. Local storage does not sync between browsers, devices or localhost ports.</p>${preferences()}${typeSelector()}<div class="settingrow"><label>Theme</label><div class="actions">${Object.entries(
      themeNames,
    )
      .map(([k, n]) =>
        btn(n, "theme:" + k, st.theme === k ? "primary" : "secondary"),
      )
      .join(
        "",
      )}</div></div><div class="settingrow"><label>Backup your journey</label><div class="actions">${btn("Export JSON", "export")}${btn("Import JSON", "import")}<input type="file" id="importFile" accept="application/json,.json" hidden></div><p class="muted">Export regularly. Import replaces existing local progress after confirmation.</p></div><div class="settingrow">${btn("Reset all progress", "reset")}</div><div class="callout">Profiles share this browser. Anyone using it can switch profiles. Backups cover the selected profile. If you publish to GitHub Pages, the website files are public. Your saved browser progress remains local. Do not commit your backup.</div>`,
  );
  $("#importFile").addEventListener("change", async (e) => {
    try {
      let f = e.target.files[0];
      if (!f) return;
      if (f.size > 15000000) throw Error("Backup too large");
      let x = JSON.parse(await f.text());
      if (x.version !== 1 || !x.state || typeof x.state !== "object")
        throw Error("Invalid backup format");
      if (confirm("Replace current progress with this backup?")) {
        st = { ...defaults(), ...clean(x.state) };
        document.body.dataset.theme = st.theme;
        document.body.dataset.type = st.type;
        save();
        render();
        settings();
        toast("Backup imported");
      }
    } catch (err) {
      toast("Import failed: " + err.message);
    }
  });
}
function credits() {
  const external = (url, title) =>
    `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${esc(title)}</a>`;
  const groups = {
    Posters: [],
    Backdrops: [],
    "Title treatments": [],
    "Character portraits": [],
    "Film stills": [],
    "Logos and other artwork": [],
  };
  for (const [key, url] of Object.entries(creditLinks)) {
    const m = /^([pblhfge])(\d+)$/.exec(key);
    let group = "Logos and other artwork",
      name = {
        brand: "Marvel logo",
        studios: "Marvel Studios logo",
        bdoom: "Doomsday backdrop",
        ldoom: "Doomsday logo",
        icon: "Iron Man profile icon",
      }[key];
    if (m) {
      let [, k, n] = m;
      n = +n;
      group = {
        p: "Posters",
        b: "Backdrops",
        l: "Title treatments",
        h: "Character portraits",
        f: "Character portraits",
        g: "Film stills",
        e: "Film stills",
      }[k];
      name = ["g", "e"].includes(k)
        ? (k === "g" ? "Infinity War" : "Endgame") +
          " · " +
          galleries[k === "g" ? 54 : 65][n]
        : ["h", "f"].includes(k)
          ? characters.find((c) => c[0] === n)[1]
          : n > 175
            ? F[n === 176 ? 0 : 3][0]
            : entry(n).title;
    }
    const host = new URL(url).hostname;
    groups[group].push([name, url, host]);
  }
  return (
    header(
      "Behind the atlas",
      "Art & credits",
      "This is a personal fan guide. Marvel and its studio partners own their characters, logos and film artwork. No affiliation or endorsement is implied.",
    ) +
    `<section class="artCredits"><div class="threeArt">${[70, 89, 136].map((n) => `<button data-action="detail:${n}" aria-label="${esc(entry(n).title)}">${cover(entry(n))}</button>`).join("")}</div>
 <div><div class="eyebrow">AI poster series</div><h2>Three windows</h2><p>One illustration, three covers. A press camera and a radio microphone tell the two sides of The Daily Bugle. A fractured skyline opens the door to What If…?</p><p>Created with OpenAI image generation for this atlas. Select any cover to visit its entry. The branching sky in the V4 guide and orbit view was created with OpenAI image generation. The original atlas also supplied the AI portal behind the universe map.</p></div></section>
 <div class="pair creditCards"><div class="panel"><div class="eyebrow">Space photography</div>${img("earth", "Earth from space")}<h3>The Blue Marble</h3><p>Apollo 17 crew, NASA. The Earth photograph marks the main MCU on the universe map.</p>${external("https://www.nasa.gov/image-article/blue-marble-image-of-earth-from-apollo-17/", "NASA image record")}</div>
 <div class="panel"><div class="eyebrow">Open fonts</div><h3>Anton & Manrope</h3><p>Anton, Manrope, Barlow Condensed and Inter are credited to their respective project authors under the SIL Open Font License.</p>${external("assets/anton-OFL.txt", "Anton licence")} · ${external("assets/manrope-OFL.txt", "Manrope licence")} · ${external("assets/barlow-condensed-OFL.txt", "Barlow licence")} · ${external("assets/inter-OFL.txt", "Inter licence")}</div></div>
 ${section("", "Artwork sources", "Artwork is credited by source. Studio images are included for personal reference. Their redistribution rights have not been verified.")}
 <input id="creditQ" type="search" aria-label="Filter image sources" placeholder="Find a title, character or source…">
 <div id="creditRows">${Object.entries(groups)
   .map(
     ([label, list]) =>
       `<details><summary>${label} <small>${list.length}</small></summary>${list
         .sort(([a], [b]) => a.localeCompare(b))
         .map(
           ([n, url, h]) =>
             `<div class="sourceLine">${external(url, n)}<small>${esc(h)}</small></div>`,
         )
         .join("")}</details>`,
   )
   .join("")}</div><p id="noCredit" hidden>No matching sources.</p>
 ${section("", "Watch guide & trailers", "The watch order and running times come from the original atlas dated 17 December 2026. Some season lengths are estimates. Character paths and the six-stop Doomsday primer are fan selections.")}
 <div class="refLinks">${briefingSources.map(([t, url]) => external(url, t)).join(" ")}${S.map((u, i) => external(u, ["Disney+ release order", "MCU movie list", "Runtime guide", "Digital Spy chronology", "Timeline reference", "Release calendar"][i])).join("")}${spotlights.map(([id, , , video]) => external("https://www.youtube.com/watch?v=" + video, entry(id).title + " trailer")).join("")}${external("https://movies.disney.com/avengers-doomsday", "Doomsday on Disney Movies")}</div>`
  );
}
function filterCredits(ev) {
  let q = ev.target.value.trim();
  let total = 0;
  document.querySelectorAll("#creditRows details").forEach((d) => {
    let n = 0;
    d.querySelectorAll(".sourceLine").forEach((el) => {
      el.hidden = !matches(el.textContent, q);
      if (!el.hidden) n++;
    });
    d.open = !!q;
    d.hidden = !n;
    d.querySelector("summary small").textContent = n;
    total += n;
  });
  $("#noCredit").hidden = !!total;
}
function toggle(id) {
  if (!entry(id)) return;
  delete st.parts[id];
  let yes = st.watched.includes(id);
  st.watched = yes ? st.watched.filter((x) => x !== id) : [...st.watched, id];
  if (yes) delete st.dateLog[id];
  else st.dateLog[id] = new Date().toISOString();
  save();
  toast(yes ? "Marked unwatched" : "Progress saved");
}
function favorite(id) {
  if (!entry(id)) return;
  st.favorites = st.favorites.includes(id)
    ? st.favorites.filter((x) => x !== id)
    : [...st.favorites, id];
  save();
  toast("My list updated");
}
function openDialog(html) {
  if (!dialog.open) lastFocus = document.activeElement;
  $("#dialogBody").innerHTML =
    (back.length ? btn(icon("left") + " Back", "back", "goBack") : "") + html;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  document.body.classList.add("modal");
}
function closeDialog() {
  if (dialog.contains($("#toast"))) document.body.append($("#toast"));
  dialog.close();
  document.body.classList.remove("modal");
  back = [];
  view = null;
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
}
function person(i) {
  const [id, name, alias, bio, ids] = characters.find((x) => x[0] === i);
  openDialog(`<div class="personIntro">${img(id === 52 ? "f52" : "h" + id, "", false)}<div><div class="eyebrow">${esc(alias)}</div><h2>${esc(name)}</h2><p>${esc(bio)}</p></div></div>
 ${traitsCard(i)}<h3>Character watch path</h3><p>${ids.filter((i) => done(entry(i))).length} of ${ids.length} watched · ${hours(sum(ids.map(entry)))}</p>${bar(ids.filter((i) => done(entry(i))).length, ids.length)}
 ${ids.map((i) => story(entry(i))).join("")}`);
}
function gallery(id, i) {
  const a = galleries[id];
  i = (i + a.length) % a.length;
  openDialog(
    `<div class="lightbox">${img((id === 54 ? "g" : "e") + i, a[i], false)}<div class="controls">${tool("left", "Previous image", "photo:" + id + "," + (i - 1))}<span>${esc(a[i])} · ${i + 1} / ${a.length}</span>${tool("right", "Next image", "photo:" + id + "," + (i + 1))}</div></div>`,
  );
}
function detail(id) {
  const e = entry(id);
  if (!e) return;
  let featured = spotlights.find((s) => s[0] === id),
    charactersHere = characters.filter((c) => c[4].includes(id));
  let links = e.links.map(entry).filter(Boolean);
  let related = E.filter(
    (y) => y.links.includes(id) && !e.links.includes(y.id),
  ).slice(0, 4);
  const watched = done(e),
    saved = faved(e);
  openDialog(`<div class="filmIntro">${img(art(e), "", false, "ambient")}${cover(e)}<div><div class="eyebrow">Step ${pad(id)} / ${esc(C[e.chapter - 1].name)}</div><h2>${esc(e.title)}</h2>
 <small>${esc(e.year)} · ${fmt(e.minutes)} · ${esc(names[e.kind])}</small>
 <p>${esc(featured ? featured[2] : briefings[e.id] ? prep.find(([id]) => id === e.id)[2] : safeSummary(e))}</p>${!poster(e) ? btn("AI artwork · Credits", "nav:credits", "link") : ""}${featured ? `<a class="link" href="https://www.youtube.com/watch?v=${featured[3]}" target="_blank" rel="noopener noreferrer">${icon("play")} Watch trailer</a>` : ""}</div></div>
 ${e.mature ? '<div class="callout">Mature themes. Check your local age rating.</div>' : ""}
 <div class="actions">${btn(icon("check") + (watched ? "Watched · Undo" : "Mark watched"), "detailtoggle:" + id, "primary")}${btn(icon(saved ? "check" : "plus") + (saved ? "In my list" : "My list"), "detailfavorite:" + id)}</div>
 ${learningCard(e)}${episodePanel(e)}${ratePanel(e)}
 ${galleries[id] ? `<h3>Film gallery</h3><div class="stills">${galleries[id].map((a, i) => `<button aria-label="${a}" data-action="photo:${id},${i}">${img((id === 54 ? "g" : "e") + i, a)}</button>`).join("")}</div>` : ""}
 ${charactersHere.length ? `<h3>Character paths</h3><div class="chiprow">${charactersHere.map((c) => btn(esc(c[1]), "person:" + c[0], "chip")).join("")}</div>` : ""}
 ${links.length ? "<h3>Background stories</h3>" + links.map(story).join("") : ""}
 ${related.length ? "<h3>Connects to</h3>" + related.map(story).join("") : ""}
 <label for="note">Personal notes</label><textarea id="note" rows="3" maxlength="10000" placeholder="Your thoughts, favourite moments, questions…">${esc(st.notes[id] || "")}</textarea>
 <div class="actions">${btn("Save note", "note:" + id, "secondary")}${id > 1 ? btn(icon("left") + " Previous", "detail:" + (id - 1), "link") : ""}${id < 175 ? btn("Next " + icon("right"), "detail:" + (id + 1), "link") : ""}</div>`);
}
let searchTerm = "";
function searchOpen() {
  openDialog(
    `<h2>Search the atlas</h2><input id="searchInput" type="search" autocomplete="off" aria-label="Search atlas" placeholder="Try Spider-Man, 2018 or a chapter…" value="${esc(searchTerm)}"><div id="results"></div>`,
  );
  const el = $("#searchInput");
  el.focus();
  el.oninput = () => {
    searchTerm = el.value;
    searchRender();
  };
  searchRender();
}
const matches = (s, q) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .includes(q.toLowerCase().replace(/[^a-z0-9]/g, ""));
function searchRender() {
  let q = searchTerm.trim(),
    ch = characters.filter((c) => matches(c[1] + c[2], q)).slice(0, 4),
    chap = C.filter((c) => matches(c.name + c.subtitle, q)).slice(0, 3);
  let results = q
    ? E.filter((e) =>
        matches(e.title + " " + safeSummary(e) + e.year + pad(e.id), q),
      ).sort(
        (a, b) => Number(matches(b.title, q)) - Number(matches(a.title, q)),
      )
    : [54, 1, 76, 90, 149].map(entry);
  let suggested = q && !results.length ? suggestions(q) : [];
  $("#results").innerHTML =
    (suggested.length
      ? "<h3>Did you mean…</h3>" + suggested.map(story).join("")
      : "") +
    (q
      ? `<div class="chiprow">${ch.map((c) => btn(esc(c[1]), "person:" + c[0], "chip")).join("")}${chap.map((c) => btn("Ch. " + two(c.id) + " · " + esc(c.name), "chapter:" + c.id, "chip")).join("")}</div>`
      : "") +
    `<h3>${q ? results.length + " matching titles" : "Featured titles"}</h3>` +
    results.map(story).join("");
}
function show(a, remember = true) {
  if (remember && view && view !== a && !view.startsWith("photo:"))
    back.push(view);
  view = a;
  let [k, v] = a.split(":");
  let id = +v;
  switch (k) {
    case "person":
      person(id);
      break;
    case "photo":
      gallery(...v.split(",").map(Number));
      break;
    case "detail":
      detail(id);
      break;
    case "profiles":
      profiles();
      break;
    case "settings":
      settings();
      break;

    case "search":
      searchOpen();
      break;
  }
}
function render() {
  let p = location.hash.slice(1).split("?")[0];
  active = pages.includes(p) ? p : "home";
  document.body.dataset.page = active;
  $(".userLabel").textContent =
    profileInfo.names[profileInfo.current] + " · Switch profile";
  document.title = pageNames[active] + " | Marvel Multiverse Atlas";
  document.querySelectorAll("[data-page]").forEach((el) => {
    if (el.dataset.page === active) el.setAttribute("aria-current", "page");
    else el.removeAttribute("aria-current");
  });
  document
    .querySelector("nav button")
    .classList.toggle(
      "active",
      !navSections.includes(active) && active !== "list",
    );
  const page = {
    home,
    watch,
    journey: routePage,
    chapters: () =>
      header(
        "The full timeline",
        "Saga chapters",
        "Select a chapter to browse its titles in story order.",
      ) +
      '<div class="grid chapters">' +
      chapterCards(C) +
      "</div>",
    characters: () =>
      header(
        "20 paths",
        "Characters",
        "Choose a character to follow their story across movies and series.",
      ) +
      '<div class="grid people">' +
      characters.map(personCard).join("") +
      "</div>",
    road,
    guide: beginner,
    compare: comparePage,
    trailers: trailerPage,
    shared: sharedPage,
    map: mapPage,
    credits,
    list: libraryPage,
    night: cinema,
    archive: archivePage,
    future: futurePage,
    vault,
  }[active]();
  main.innerHTML =
    active === "home"
      ? page
      : `<div class="wrap page ${active}Page">${page}</div>`;
  if (active === "journey")
    main.querySelector(".page").insertAdjacentHTML("beforeend", planner());
  if (active === "list")
    main.querySelector(".page").insertAdjacentHTML("beforeend", sharePanel());
  if (active === "characters")
    main
      .querySelector(".pagehead")
      .insertAdjacentHTML(
        "beforeend",
        btn("Compare characters", "nav:compare", "secondary"),
      );
  if (active === "road")
    main.querySelector(".feature").insertAdjacentHTML("afterend", roadIntro());
  if (active === "map") mapBindings();
  if (active === "night") nightBindings();
  if (active === "watch") tableRender();
  if (active === "credits") $("#creditQ").oninput = filterCredits;
  if (active === "archive") archiveRender();
  $("#daily")?.addEventListener("change", (e) => {
    st.hours = Math.min(8, Math.max(0.25, Number(e.target.value) || 1));
    e.target.value = st.hours;
    save();
    $("#days").textContent =
      Math.ceil(timeLeft(route()) / 60 / st.hours) + " days";
  });
  $("#q")?.addEventListener("input", (e) => {
    filter.q = e.target.value;
    filter.page = 1;
    tableRender();
  });
  for (let id of ["kind", "chapter", "status", "sort"])
    $("#" + id)?.addEventListener("change", (e) => {
      if (id === "sort") sort = e.target.value;
      else filter[id] = e.target.value;
      filter.page = 1;
      tableRender();
    });
  $("#archiveSearch")?.addEventListener("input", (e) => {
    archiveQ = e.target.value;
    archiveRender();
  });
  document.querySelectorAll(".rail").forEach((el) => {
    el.onscroll = () => railState(el);
    railState(el);
  });
}
function railState(el) {
  const a = el.parentNode.querySelectorAll(".controls .circle");
  a[0].disabled = el.scrollLeft < 2;
  a[1].disabled = el.scrollLeft + el.clientWidth >= el.scrollWidth - 2;
}
function refresh() {
  let positions = [...document.querySelectorAll(".rail,.sky")].map((el) => [
    el.id,
    el.scrollLeft,
  ]);
  const y = window.scrollY;
  render();
  for (let [id, x] of positions)
    if (id && document.getElementById(id))
      document.getElementById(id).scrollLeft = x;
  window.scrollTo(0, y);
}
const emptyFilter = () => ({
  q: "",
  kind: "all",
  chapter: "all",
  status: "all",
  routeOnly: false,
  page: 1,
});
function handle(a) {
  let [k, v] = a.split(":"),
    id = +v;
  if (!["menu", "profile"].includes(k)) menus();
  if (st.sound && k !== "audio") cue();
  if (editionAction(k, v)) return;
  switch (k) {
    case "nav":
      if (v === "watch") {
        filter = emptyFilter();
        sort = "order";
      }
      go(v);
      break;
    case "menu":
      menus("more");
      break;
    case "episode":
    case "rate":
      editStory(k, v);
      break;
    case "savetab":
      tabId = id;
      render();
      break;
    case "type":
      st.type = v;
      document.body.dataset.type = v;
      save();
      settings();
      break;
    case "nightReset":
      night = { time: 150, group: "all", unseen: night.unseen, choice: 1 };
      updatePick();
      break;
    case "shuffle":
      updatePick(true);
      break;
    case "collection":
      night.group = v;
      updatePick(true);
      document
        .querySelector(".nightFilters")
        .scrollIntoView({ block: "start" });
      break;
    case "profile":
      menus("profile");
      break;
    case "close":
      closeDialog();
      break;
    case "back":
      show(back.pop(), false);
      break;
    case "search":
      searchTerm = "";
      show(a);
      break;
    case "settings":
    case "photo":
    case "detail":
    case "person":
      show(a);
      break;
    case "prev":
      showSlide(slide - 1);
      break;
    case "next":
      showSlide(slide + 1);
      break;
    case "slide":
      showSlide(id);
      break;
    case "scroll": {
      let rail = document.getElementById(v.replace("-", ""));
      rail.scrollBy({
        left: rail.clientWidth * (v.startsWith("-") ? -1 : 1),
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
      break;
    }
    case "layout":
      layout = v;
      tableRender();
      break;
    case "branch":
      branch = id;
      render();
      if (innerWidth < 850) $(".map .panel").scrollIntoView({ block: "start" });
      break;
    case "toggle":
      toggle(id);
      refresh();
      break;
    case "favorite":
      favorite(id);
      refresh();
      break;
    case "detailtoggle":
    case "detailfavorite": {
      const note = $("#note").value,
        y = dialog.scrollTop;
      k === "detailtoggle" ? toggle(id) : favorite(id);
      refresh();
      detail(id);
      $("#note").value = note;
      dialog.scrollTop = y;
      break;
    }
    case "note":
      st.notes[id] = $("#note").value.trim();
      save();
      toast("Note saved");
      refresh();
      break;
    case "route":
      st.route = v;
      save();
      render();
      break;
    case "filterroute":
      st.route = v;
      filter.routeOnly = true;
      filter.page = 1;
      save();
      if (active !== "watch") {
        filter = { ...emptyFilter(), routeOnly: true };
        sort = "order";
        go("watch");
      } else render();
      break;
    case "allroute":
      filter.routeOnly = false;
      filter.page = 1;
      render();
      break;
    case "chapter":
      filter = { ...emptyFilter(), chapter: String(id) };
      sort = "order";
      go("watch");
      break;
    case "saved":
      filter = { ...emptyFilter(), status: v };
      go("watch");
      break;
    case "clear":
      filter = emptyFilter();
      sort = "order";
      render();
      break;
    case "page":
      filter.page += id;
      tableRender();
      $("#tableZone").scrollIntoView();
      break;
    case "secret":
      st.secret = true;
      save();
      openDialog(
        '<div class="eyebrow">SIGNAL DECRYPTED</div><h2>Reality 616 acknowledged.</h2><p>You found the hidden portal signal. A new achievement has been added to the Collector’s Vault.</p>' +
          btn("Open vault", "nav:vault", "primary"),
      );
      break;
    case "quiz": {
      let [i, j] = v.split(",").map(Number);
      st.quiz[i] = j;
      save();
      render();
      break;
    }
    case "theme":
      st.theme = v;
      document.body.dataset.theme = v;
      save();
      settings();
      break;
    case "export": {
      const a = document.createElement("a");
      const url = URL.createObjectURL(
        new Blob([JSON.stringify({ version: 1, state: st }, null, 2)], {
          type: "application/json",
        }),
      );
      a.href = url;
      a.download = "multiverse-atlas-backup.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast("Backup exported");
      break;
    }
    case "import":
      $("#importFile").click();
      break;
    case "reset":
      if (
        confirm(
          "Erase this profile’s local progress, favourites, notes and achievements? Export a backup first if needed.",
        )
      ) {
        let { theme, type } = st;
        st = { ...defaults(), theme, type };
        save();
        render();
        settings();
        toast("Progress reset");
      }
      break;
  }
}
document.addEventListener("click", (e) => {
  let b = e.target.closest("[data-action]");
  if (b && !b.disabled) {
    handle(b.dataset.action);
    return;
  }
  if (e.target.closest('a[data-page="list"]')) {
    tabId = 0;
    if (active === "list") render();
  }
  if (e.target.closest(".skip")) {
    e.preventDefault();
    main.focus();
    return;
  }
  if (e.target.closest('a[data-page="watch"]')) {
    filter = emptyFilter();
    sort = "order";
    if (active === "watch") render();
  }
  if (!e.target.closest(".dropdown")) menus();
});
document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) {
    if (e.target.id === "searchInput" && e.key === "Enter")
      $("#results .story")?.click();
    return;
  }
  if (e.key === "Escape") menus();
  if (e.key === "/" && !dialog.open) {
    e.preventDefault();
    handle("search");
  }
  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    const left = e.key === "ArrowLeft";
    if (dialog.open && view?.startsWith("photo:"))
      $(".lightbox .controls").querySelectorAll("button")[left ? 0 : 1].click();
    else if (
      !dialog.open &&
      active === "home" &&
      scrollY < 180 &&
      !e.target.closest(".rail")
    )
      handle(left ? "prev" : "next");
  }
});
window.addEventListener("resize", () =>
  document.querySelectorAll(".rail").forEach(railState),
);
window.addEventListener("hashchange", () => {
  if (dialog.open) closeDialog();
  menus();
  render();
  window.scrollTo(0, 0);
});
dialog.addEventListener("cancel", (e) => {
  e.preventDefault();
  closeDialog();
});
dialog.addEventListener("click", (e) => {
  if (e.target === dialog) {
    let r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      closeDialog();
  }
});
main.addEventListener(
  "touchstart",
  (e) => {
    heroTouch = e.target.closest(".hero") ? e.touches[0] : null;
  },
  { passive: true },
);
main.addEventListener(
  "touchend",
  (e) => {
    if (!heroTouch) return;
    let dx = e.changedTouches[0].clientX - heroTouch.clientX,
      dy = e.changedTouches[0].clientY - heroTouch.clientY;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5)
      showSlide(slide + (dx < 0 ? 1 : -1));
    heroTouch = null;
  },
  { passive: true },
);
bootAtlas();
render();

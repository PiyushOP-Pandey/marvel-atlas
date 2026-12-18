// Only the six orientation titles have a written recap. Other titles link to their catalogue context.
const vocabulary = [
  [
    "Universe",
    "A whole world with its own history. New York and Wakanda can both be on the same Earth.",
    "Ek poori duniya jiski apni history hai. New York aur Wakanda ek hi Earth par ho sakte hain.",
    149,
  ],
  [
    "Timeline",
    "The order in which things happen. Think of it as a line connecting the pages of one story.",
    "Ek kahaani mein kab kya hua, uska poora silsila. Jaise kitaab ke panne ek ke baad ek.",
    65,
  ],
  [
    "Branch",
    "A different choice can send events down another path, like a road splitting at a junction.",
    "Ek alag faisle se kahaani ka raasta badal sakta hai, jaise ek sadak se do raaste nikalte hain.",
    76,
  ],
  [
    "Variant",
    "A version of someone whose life has taken a different path. Variants can even look different.",
    "Ek hi insaan ka doosra version jiski zindagi alag rahi ho. Shakal bhi alag ho sakti hai.",
    90,
  ],
  [
    "TVA",
    "The Time Variance Authority watches over timelines and investigates events that change their course.",
    "Time Variance Authority timelines par nazar rakhti hai aur pata lagaati hai ki raasta kab aur kyun badla.",
    76,
  ],
  [
    "Multiverse",
    "All those realities together. If each universe is a book, the multiverse is the whole library.",
    "Agar har universe ek kitaab hai, toh multiverse poori library hai.",
    130,
  ],
  [
    "Incursion",
    "The boundary between two universes breaks down. The collision threatens both worlds.",
    "Do universes ke beech ki sarhad toot jaati hai. Takkar se dono ko khatra hota hai.",
    118,
  ],
  [
    "Crossover",
    "Stories or characters that usually follow separate paths meet. They don’t have to come from different universes.",
    "Jab alag kahaaniyon ke log milte hain. Zaroori nahi ki woh alag universes se aaye hon.",
    8,
  ],
];
const tr = (en, hi) => (st.lang === "hi" ? hi : en);
function langSwitch() {
  return `<div class="options language" role="group" aria-label="Guide language">${[
    ["en", "English"],
    ["hi", "Hinglish"],
  ]
    .map(
      ([val, title]) =>
        `<button aria-pressed="${st.lang === val}" data-action="changeLang:${val}">${title}</button>`,
    )
    .join("")}</div>`;
}
function before(e) {
  return briefings[e.id]?.[st.lang === "hi" ? 2 : 0];
}
function safeSummary(e) {
  if (!st.protect || done(e)) return e.connection;
  return (
    before(e) ||
    spotlights.find((s) => s[0] === e.id)?.[2] ||
    `${names[e.kind]} · ${C[e.chapter - 1].name}. ${e.links.length ? "Background viewing is available." : "No background titles listed."}`
  );
}
function recap(e) {
  const show = done(e) || !st.protect;
  return `<details class="recap" ${show ? "open" : ""}><summary>${show ? tr("After watching", "Dekhne ke baad") : tr("Reveal recap · Contains spoilers", "Recap dekho · Spoilers hain")}</summary><p>${esc(briefings[e.id][st.lang === "hi" ? 3 : 1])}</p></details>`;
}
function learningCard(e) {
  let text = before(e);
  if (!text)
    return `<details class="reading"><summary>Story context${!done(e) && st.protect ? " · Possible spoilers" : ""}</summary><p>${esc(e.connection)}</p><p>${e.links.length ? "Suggested background · " + e.links.map((i) => esc(short(entry(i)))).join(" / ") : "No earlier story listed."}</p>${btn("Beginner guide", "nav:guide", "link")}</details>`;
  return `<div class="reading"><div class="rowhead"><h3>${tr("Before watching", "Dekhne se pehle")}</h3>${langSwitch()}</div><p>${text}</p>${recap(e)}</div>`;
}
function beginner() {
  const items = prep.map((r) => entry(r[0])),
    count = items.filter(done).length;
  return `<section class="introWorld">${img("cosmos", "", false)}<div class="eyebrow">${tr("Beginner guide", "Pehli baar")}</div><h1>${tr("The multiverse, explained", "Multiverse samjho")}</h1><p>${tr("Start with one Earth. Follow a choice, a different version of a hero and the moment two worlds collide.", "Ek Earth se shuru karo. Dekho kaise ek faisla ek kahaani badalta hai aur do duniyaon ko mila deta hai.")}</p>${langSwitch()}</section>
 ${section("", "The basics", "")}<div class="gloss">${vocabulary.map(([word, en, hi, id]) => `<details><summary>${word}</summary><p>${tr(en, hi)}</p>${btn(esc(short(entry(id))), "detail:" + id, "link")}</details>`).join("")}</div>
 ${section("", tr("Six stories to follow", "Chhe kahaaniyaan"), tr("These picks build on Infinity War. The recaps open automatically when you mark a title watched.", "Pehle Infinity War dekho. Kisi title ko watched mark karte hi uska recap khul jaayega."))}
 <div class="actions">${btn("Infinity War", "detail:54", "link")}<span>${count} / 6 · ${fmt(timeLeft(items))} ${tr("left", "baaki")}</span>${btn("Plan dates", "planPrep", "secondary")}</div>
 <div class="lessons">${prep
   .map(([id, t], i) => {
     const e = entry(id);
     return `<article><button data-action="detail:${id}" aria-label="Details for ${esc(short(e))}">${img(poster(e), short(e))}</button><div><div class="eyebrow">${two(i + 1)} / ${t}</div><h3>${esc(short(e))}</h3><p>${before(e)}</p>${recap(e)}<div class="actions">${btn(done(e) ? icon("check") + " Watched" : "Mark watched", "toggle:" + id, done(e) ? "primary" : "secondary")}${btn("Details", "detail:" + id, "link")}</div></div></article>`;
   })
   .join("")}</div>
 <div class="actions">${btn("Road to Doomsday", "nav:road", "primary")}${btn("Explore the map", "nav:map")}</div>`;
}
function roadIntro() {
  return `<section class="comicNotes"><div class="rowhead"><h2>Doom &amp; Secret Wars</h2>${langSwitch()}</div><p>${tr("These stories come from the comics. The films can take a different path.", "Yeh kahaaniyaan comics ki hain. Films mein kahaani badal sakti hai.")}</p><div class="gloss">${comicBriefs.map(([word, en, hi]) => `<details><summary>${word}</summary><p>${tr(en, hi)}</p></details>`).join("")}</div><div class="actions">${btn("Beginner guide", "nav:guide", "primary")}${btn("Reading sources", "nav:credits", "link")}</div></section>`;
}
const traits = {
  31: [
    "Powered armour, engineering",
    "A suit needs power and repairs",
    "Rhodey, Pepper Potts",
  ],
  12: [
    "Spider-sense, webs and agility",
    "Protecting loved ones while keeping a secret",
    "MJ, Ned Leeds",
  ],
  16: [
    "Enhanced strength, shield tactics",
    "A strong moral code can divide allies",
    "Bucky Barnes, Sam Wilson",
  ],
  24: [
    "Portals, spells and relics",
    "Powerful spells can have unintended effects",
    "Wong, the Ancient One",
  ],
  13: [
    "Lightning, strength and enchanted weapons",
    "Acting before he knows the whole story",
    "Loki, Valkyrie",
  ],
  27: [
    "Chaos magic, telekinesis",
    "Grief can cloud her judgement",
    "Vision, Pietro",
  ],
  28: [
    "Enhanced senses and a vibranium suit",
    "Balancing duty to Wakanda with helping others",
    "Shuri, Okoye",
  ],
  11: [
    "Espionage, field tactics",
    "Human limits against superhuman opponents",
    "Clint Barton, Yelena",
  ],
  17: [
    "Extraordinary strength and durability",
    "Banner and the Hulk can disagree",
    "Natasha, Thor",
  ],
  18: [
    "Piloting, blasters and improvisation",
    "Emotion can override a careful plan",
    "Gamora, Rocket",
  ],
  52: [
    "Flight, energy blasts",
    "Understanding a past shaped by other people",
    "Maria Rambeau, Fury",
  ],
  26: [
    "Phasing, flight, changing density",
    "Protecting a powerful energy source",
    "Wanda, the Avengers",
  ],
  14: [
    "Metal arm and elite field training",
    "Recovering from years of manipulation",
    "Steve Rogers, Sam Wilson",
  ],
  15: [
    "Aerial rescue, mechanical wings",
    "Human endurance and equipment limits",
    "Bucky Barnes, Steve Rogers",
  ],
  29: [
    "Vibranium engineering and invention",
    "Balancing the lab with royal responsibilities",
    "T’Challa, Ramonda",
  ],
  32: [
    "Heavy armour and military tactics",
    "Reliance on suit systems",
    "Tony Stark, the Avengers",
  ],
  20: [
    "Engineering and plant growth",
    "Two very different ways of communicating",
    "Peter Quill, Mantis",
  ],
  23: [
    "Cybernetic upgrades and combat",
    "Learning to trust her allies",
    "Gamora, Rocket",
  ],
  22: [
    "Sensing and altering emotions",
    "Usually needs physical contact",
    "Drax, Peter Quill",
  ],
  21: [
    "Strength and close combat",
    "Takes figurative language literally",
    "Mantis, Gamora",
  ],
};
function traitList(i) {
  return `<dl class="traits">${traits[i].map((v, n) => `<div><dt>${["Abilities", "Challenge", "Connections"][n]}</dt><dd>${v}</dd></div>`).join("")}</dl>`;
}
function traitsCard(i) {
  return (
    traitList(i) +
    btn("Compare with another character", "versus:" + i, "secondary")
  );
}
let pairIDs = [31, 12];
function comparePage() {
  let chosen = pairIDs.map((id) => characters.find((c) => c[0] === id)),
    shared = chosen[0][4].filter((i) => chosen[1][4].includes(i));
  return (
    header(
      "Character files",
      "Side by side",
      "Choose two characters to see what they can do and where their watch paths meet.",
    ) +
    `<div class="match">${chosen.map(([id, n, a, b, ids], idx) => `<article class="panel"><select aria-label="Character ${idx + 1}" data-pair="${idx}">${characters.map((c) => `<option value="${c[0]}" ${id === c[0] ? "selected" : ""} ${pairIDs[1 - idx] === c[0] ? "disabled" : ""}>${esc(c[1])}</option>`).join("")}</select><div class="rowhead"><button data-action="person:${id}" aria-label="Explore ${n}">${img(id === 52 ? "f52" : "h" + id, n, false)}</button><div><h3>${a}</h3><small>${ids.length} titles · ${hours(sum(ids.map(entry)))}</small></div></div>${traitList(id)}${btn("View profile", "person:" + id, "link")}</article>`).join("")}</div>${section("", "Shared stories", shared.length ? shared.length + " titles on both paths" : "No shared titles in these two watch paths.")}<div class="grid movies">${shared.map((i) => card(entry(i))).join("")}</div>`
  );
}
let zoomValue = 1,
  worldPair = [0, 1];
function worldComparison() {
  return `<div class="match">${worldPair.map((ix, i) => `<div class="panel"><select data-world="${i}" aria-label="World ${i + 1}">${branches.map(([n], j) => `<option ${ix === j ? "selected" : ""} ${worldPair[1 - i] === j ? "disabled" : ""} value="${j}">${n}</option>`).join("")}</select><h3>${branches[ix][1]}</h3><p>${branches[ix][3]}</p>${btn("Locate on map", "locate:" + ix, "link")}</div>`).join("")}</div>`;
}
function mapBindings() {
  const sky = $(".sky"),
    frame = document.createElement("div");
  frame.className = "mapScroll";
  frame.tabIndex = 0;
  frame.setAttribute("aria-label", "Map viewport. Scroll to pan when zoomed.");
  sky.before(frame);
  frame.append(sky);
  $(".map").insertAdjacentHTML(
    "beforebegin",
    `<div class="actions mapControls">${tool("minus", "Zoom out", "zoom:-1")}<b id="zoomPercent"></b>${tool("plus", "Zoom in", "zoom:1")}${btn("Reset", "zoom:0", "link")}${btn("Compare worlds", "worlds", "secondary")}</div>`,
  );
  $(".map").insertAdjacentHTML(
    "afterend",
    '<div id="worldCompare" hidden></div>',
  );
  orbitControls();
  zoomMap(0, true);
}
function zoomMap(delta, restore = false) {
  if (!restore)
    zoomValue = delta ? Math.min(2.5, Math.max(1, zoomValue + delta * 0.5)) : 1;
  const frame = $(".mapScroll"),
    sky = $(".sky");
  sky.style.width = zoomValue * 100 + "%";
  sky.style.height = zoomValue * 100 + "%";
  $("#zoomPercent").textContent = Math.round(zoomValue * 100) + "%";
  $('[data-action="zoom:-1"]').disabled = zoomValue === 1;
  $('[data-action="zoom:1"]').disabled = zoomValue === 2.5;
  const node = sky.querySelectorAll(".orb")[branch];
  const [x, y] = [parseFloat(node.style.left), parseFloat(node.style.top)];
  frame.scrollLeft = (sky.offsetWidth * x) / 100 - frame.clientWidth / 2;
  frame.scrollTop = (sky.offsetHeight * y) / 100 - frame.clientHeight / 2;
}

// Perspective projection of the illustrated index, in scene units.
// A camera orbits a tilted ring. Labels stay upright at every viewing angle.
let spatial = false,
  azimuth = 0;
function projectRing() {
  const sky = $(".mapScroll .sky");
  if (!sky) return;
  const theta = (azimuth * Math.PI) / 180,
    tilt = 0.73,
    distance = 5.6;
  const points = branches.map((_, i) => {
    if (i === 0) return [50, 49, 1];
    const t = ((i - 1) * Math.PI * 2) / 7 + theta;
    const x = 2.05 * Math.sin(t),
      y = 2.05 * Math.cos(t),
      z0 = 0.16 * Math.sin(((i - 1) * Math.PI * 4) / 7);
    const z = -y * Math.sin(tilt) + z0 * Math.cos(tilt);
    const scale = distance / (distance - z);
    return [
      50 + 16.6 * x * scale,
      43 - 18 * (y * Math.cos(tilt) + z0 * Math.sin(tilt)) * scale,
      scale,
    ];
  });
  sky.querySelectorAll(".orb").forEach((el, i) => {
    const [x, y, depth] = points[i];
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.style.transform =
      "translate(-50%,-50%) scale(" + Math.min(1.06, depth * 0.94) + ")";
    el.style.zIndex = String(Math.round(depth * 10));
    el.style.filter = "brightness(" + Math.min(1.12, depth) + ")";
  });
  sky.querySelectorAll("svg path").forEach((el, i) => {
    let [x, y] = points[i + 1];
    el.setAttribute("d", "M50 49 L" + x + " " + y);
    if (i + 1 === branch) el.classList.add("selected");
  });
}
function orbitControls() {
  const sky = $(".mapScroll .sky"),
    controls = $(".mapControls");
  controls.insertAdjacentHTML(
    "afterbegin",
    `<button class="secondary" aria-pressed="${spatial}" data-action="spatial">${icon("compass")} ${spatial ? "Flat map" : "3D orbit"}</button>`,
  );
  if (!spatial) return;
  sky.classList.add("ring");
  sky.querySelector(":scope > img").src = src("cosmos");
  controls.insertAdjacentHTML(
    "afterend",
    `<label class="orbitRange">Rotate view<input id="azimuth" type="range" min="-180" max="180" step="1" value="${azimuth}"><output>${azimuth}°</output></label>`,
  );
  const range = $("#azimuth");
  function rotate(n) {
    azimuth = n;
    range.value = n;
    $(".orbitRange output").textContent = n + "°";
    projectRing();
  }
  range.oninput = () => rotate(+range.value);
  let start = null;
  sky.onpointerdown = (ev) => {
    if (ev.target.closest("button") || ev.button !== 0) return;
    start = { x: ev.clientX, y: azimuth };
    sky.setPointerCapture(ev.pointerId);
  };
  sky.onpointermove = (ev) => {
    if (!start) return;
    let n = Math.round(
      start.y + ((ev.clientX - start.x) / sky.clientWidth) * 260,
    );
    rotate(((n + 540) % 360) - 180);
  };
  sky.onpointerup = sky.onpointercancel = () => {
    start = null;
  };
  projectRing();
}

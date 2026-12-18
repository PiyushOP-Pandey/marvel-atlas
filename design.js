// V4 editorial selection
const homeSets = {
  Films: [54, 51, 1, 47, 118, 65, 127, 149, 68, 8, 18, 38, 7, 145, 79, 44],
  Series: [76, 74, 117, 81, 135, 75, 78, 119, 130, 122, 148, 150],
  Specials: [125, 123, 11, 9, 4, 6, 15, 35, 41, 52],
};
let selectedSet = "Films";
const navSections = ["home", "watch", "characters", "map", "road"];
const v4Icons = {
  home: '<path d="m3 10 9-7 9 7v10H15v-6H9v6H3Z"/>',
  compass:
    '<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
  movies:
    '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 4l3 5m3-5 3 5m3-5 3 5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
  calendar:
    '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 11h18"/>',
  minus: '<path d="M4 12h16"/>',
  share:
    '<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 10.5 6.8-4m-6.8 7 6.8 4"/>',
  book: '<path d="M12 6C8 4 6 4 2 5v14q5-2 10 0 5-2 10 0V5q-5-1-10 1v13"/>',
};
const slideNames = {
  90: "No Way Home",
  54: "Infinity War",
  118: "Doctor Strange",
  65: "Endgame",
  47: "Ragnarok",
};
function masthead() {
  const more = [
    ...navSections,
    "chapters",
    "night",
    "guide",
    "compare",
    "trailers",
    "journey",
    "vault",
    "future",
    "archive",
    "credits",
  ];
  return `<div class="wrap top">${tool("menu", "Navigation", "menu", "plain burger")}<a class="brand" aria-label="Marvel Multiverse Atlas home" href="#home">${img("brand", "Marvel", false)}<span>Multiverse<br><b>Atlas</b></span></a>
 <nav aria-label="Main">${navSections.map(link).join("")}<button data-action="menu" aria-expanded="false" aria-controls="more">More ${icon("down")}</button></nav>
 <div class="utilities">${tool("search", "Search atlas (/)", "search", "plain")}<i></i><a href="#list" data-page="list" aria-label="My list">${icon("save")}<span>My list</span></a><button class="avatar" data-action="profile" aria-label="Profile and settings" aria-expanded="false" aria-controls="profile">${img("icon", "", false)}${icon("down")}</button></div>
 <div id="more" class="dropdown" hidden>${more.map(link).join("")}</div>
 <div id="profile" class="dropdown" hidden><button data-action="profiles" class="userLabel"></button>${link("journey")}${link("list")}${link("vault")}<button data-action="settings">Settings & backup</button><button data-action="nav:credits">Sources & credits</button></div></div>`;
}
function mobileNav() {
  return [
    ["home", "Home", "home"],
    ["watch", "Watch", "movies"],
    ["map", "Explore", "compass"],
    ["guide", "Guide", "book"],
    ["list", "My list", "save"],
  ]
    .map(
      ([k, label, ic]) =>
        `<a href="#${k}" data-page="${k}">${icon(ic)}${label}</a>`,
    )
    .join("");
}
function slides() {
  const [id, phase, summary, vid] = spotlights[slide],
    e = entry(id);
  return `<div class="heroArt hero${id}">${img("b" + id, "", false)}</div><div class="wrap stage"><div class="headline">
 <h1>${img("studios", "Marvel Studios", false, "studio")}${img("l" + id, e.title, false, "wordmark")}</h1>
 <div class="meta"><span>Phase ${phase}</span>${e.year}<i></i>${icon("clock")}${fmt(e.minutes)}<i></i>Action &amp; adventure</div>
 <p>${summary}</p><div class="actions"><a href="https://www.youtube.com/watch?v=${vid}" target="_blank" rel="noopener noreferrer" class="primary" aria-label="Watch official trailer on YouTube">${icon("play")} Watch trailer</a>${btn(icon("info") + " More info", "detail:" + id, "secondary")}${tool(faved(e) ? "check" : "plus", faved(e) ? "Remove from My List" : "Add to My List", "favorite:" + id, "circle heroPin")}</div></div></div>`;
}
function carousel() {
  return `<section class="hero" aria-label="Featured movies" aria-roledescription="carousel"><div class="scene" aria-live="polite">${slides()}</div>
 <div class="wrap pager"><div class="controls">${tool("left", "Previous feature", "prev")}${tool("right", "Next feature", "next")}<div class="position"><b id="count">${two(slide + 1)}</b><div class="dots">${dots()}</div><span>05</span></div></div>
 <div class="previews">${spotlights.map(([id], n) => `<button aria-label="Feature ${slideNames[id]}" aria-pressed="${slide === n}" data-action="slide:${n}">${img("t" + id, slideNames[id], false)}</button>`).join("")}</div></div></section>`;
}
function highlights() {
  return `<section class="shelf premier" aria-label="Marvel essentials"><div class="sectionhead"><h2>Marvel essentials</h2>
 <div class="options">${Object.keys(homeSets)
   .map(
     (x) =>
       `<button aria-pressed="${selectedSet === x}" data-action="pickset:${x}">${x}</button>`,
   )
   .join("")}</div>
 <div class="controls">${btn("View all", "browseSet", "link")}${tool("left", "Previous titles", "scroll:-selections")}${tool("right", "Next titles", "scroll:selections")}</div></div>
 <div id="selections" class="rail movies">${homeSets[selectedSet].map((id) => card(entry(id))).join("")}</div></section>`;
}
function home() {
  const a = route(),
    next =
      a.find((e) => underway(e) && !e.mature) ||
      a.find((e) => !done(e) && !e.mature);
  const some = st.watched.length > 0 || E.some(underway);
  return (
    carousel() +
    `<div class="wrap home">
 ${!storageOK ? '<div class="callout">Storage is unavailable. Export a backup before closing.</div>' : ""}
 ${some && next ? `<div class="resume">${img(poster(next) || art(next))}<div><small>${underway(next) ? "Continue series" : "Up next · " + pct(a.filter(done).length, a.length) + "% complete"}</small><h3>${esc(short(next))}</h3>${partialLine(next)}</div>${btn("Continue", "detail:" + next.id, "link")}</div>` : ""}
 ${highlights()}
 <section class="discovery"><div class="promo guidePromo">${img("cosmos")}<div><div class="eyebrow">English &amp; Hinglish</div><h2>New to Marvel?</h2><p>Learn how the worlds connect, one story at a time.</p>${btn("Open beginner guide", "nav:guide", "primary")}</div></div>${roadBanner()}</section>
 ${rail("Character spotlight", characters.map(personCard).join(""), "characters", "people", "people")}
 ${rail("Saga chapters", chapterCards(C), "chapters", "chaptersRail", "chapters")}
 <section class="nightPromo">${img("b47")}<div><div class="eyebrow">Choose a runtime</div><h2>Movie night</h2><p>Find a short or a feature that fits the time you have tonight.</p>${btn("Find a title", "nav:night", "primary")}</div></section>
 ${rail(
   "Watch order",
   a
     .slice(0, 16)
     .map((e) => card(e, true))
     .join(""),
   "watch",
   "movies",
   "movies",
 )}
 <div class="endLinks">${btn("Plan your journey", "nav:journey")}${btn("Explore universes", "nav:map")}</div></div>`
  );
}
function trailerPage() {
  return (
    header(
      "Screening room",
      "Official trailers",
      "Choose a trailer to open it on YouTube. Trailers can reveal plot details.",
    ) +
    `<div class="trailerGrid">${spotlights.map(([id, ph, s, v]) => `<article><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=${v}" aria-label="Play ${esc(short(entry(id)))} official trailer">${img("b" + id)}<span>${icon("play")}</span></a><div><h3>${esc(short(entry(id)))}</h3>${btn("Details", "detail:" + id, "link")}</div></article>`).join("")}<article><a href="https://movies.disney.com/avengers-doomsday" target="_blank" rel="noopener noreferrer" aria-label="Doomsday on Disney">${img("bdoom")}<span>${icon("external")}</span></a><div><h3>Avengers: Doomsday</h3>${btn("Guide", "nav:road", "link")}</div></article></div>`
  );
}

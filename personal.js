const themeNames = {
  red: "Crimson",
  cosmic: "Cosmic",
  tva: "TVA amber",
  doom: "Doom",
  wakanda: "Wakanda",
  infinity: "Infinity",
  comic: "Comic ink",
};
function readProfiles() {
  try {
    let x = JSON.parse(localStorage.getItem(baseKey + "/profiles"));
    if (
      Array.isArray(x?.names) &&
      x.names.length > 0 &&
      x.names.length <= 8 &&
      x.names.every((n) => typeof n === "string" && n.length <= 28) &&
      Number.isInteger(x.current) &&
      x.names[x.current]
    )
      return x;
  } catch {}
  return { names: ["Viewer 1"], current: 0 };
}
function profileKey(i) {
  return baseKey + (i ? "/viewer/" + i : "");
}
function profiles() {
  openDialog(
    `<h2>Who's watching?</h2><p>These profiles are stored on this browser. Everyone on this device can open them.</p><div class="viewerList">${profileInfo.names.map((n, i) => `<button data-action="viewer:${i}" aria-pressed="${i === profileInfo.current}"><b>${esc(n)}</b>${i === profileInfo.current ? icon("check") : ""}</button>`).join("")}</div><div class="viewerEdit"><label for="vName">Profile name</label><input id="vName" placeholder="Enter a nickname" maxlength="28" autocomplete="off"><div class="actions">${profileInfo.names.length < 8 ? btn("Create profile", "newViewer", "primary") : ""}${btn("Rename current", "renameViewer")}</div></div>`,
  );
}
function switchUser(i, mode) {
  const data = { current: i, names: profileInfo.names.slice() };
  if (mode) {
    const name = $("#vName").value.trim();
    if (
      !name ||
      data.names.some(
        (n, j) => j !== i && n.toLowerCase() === name.toLowerCase(),
      )
    )
      return toast("Enter a unique nickname");
    data.names[i] = name;
  }
  try {
    const nextKey = profileKey(i),
      loaded = JSON.parse(localStorage.getItem(nextKey) || "{}");
    if (i !== profileInfo.current) {
      save();
      if (!storageOK) return;
    }
    localStorage.setItem(baseKey + "/profiles", JSON.stringify(data));
    if (i !== profileInfo.current) {
      st = { ...defaults(), ...clean(loaded) };
      key = nextKey;
    }
    profileInfo = data;
    document.body.dataset.type = st.type;
    document.body.dataset.theme = st.theme;
    save();
    filter = emptyFilter();
    tabId = 0;
    night.choice = 1;
    closeDialog();
    go("home");
    toast("Viewing as " + data.names[i]);
  } catch {
    toast("This browser could not switch profiles. Check local storage.");
  }
}
function preferences() {
  return `<div class="settingrow"><label>Viewer</label>${btn(esc(profileInfo.names[profileInfo.current]) + " · Switch profile", "profiles")}</div><div class="settingrow"><label>Guide language</label>${langSwitch()}</div>
 <div class="settingrow"><label>Reading &amp; sound</label><div class="actions">${btn("Spoiler guard " + (st.protect ? "on" : "off"), "guard", st.protect ? "primary" : "secondary")}${btn("UI sounds " + (st.sound ? "on" : "off"), "audio", st.sound ? "primary" : "secondary")}</div><p>Guard hides unwatched recaps and catalogue notes. Artwork, trailers and character profiles can still give clues.</p></div>
 <div class="settingrow"><label>Offline access</label>${offlineControl()}<p id="offlineNote" role="status">Downloads the guide and its artwork to this browser. External trailers still need internet access.</p></div>`;
}
let ctxAudio;
function cue() {
  try {
    ctxAudio ??= new AudioContext();
    const ac = ctxAudio,
      osc = ac.createOscillator(),
      gain = ac.createGain(),
      t = ac.currentTime;
    osc.frequency.value = 520;
    osc.frequency.exponentialRampToValueAtTime(740, t + 0.07);
    gain.gain.setValueAtTime(0.028, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
    osc.connect(gain).connect(ac.destination);
    osc.start();
    osc.stop(t + 0.11);
  } catch {}
}
function suggestions(q) {
  q = q.toLowerCase().replace(/[^a-z0-9]/g, "");
  if (q.length < 3 || q.length > 36) return [];
  function distance(a, b) {
    let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      let row = [i];
      for (let j = 1; j <= b.length; j++)
        row[j] = Math.min(
          row[j - 1] + 1,
          prev[j] + 1,
          prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
        );
      prev = row;
    }
    return prev[b.length];
  }
  return E.map((e) => {
    let words = short(e)
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter(Boolean);
    let a = words.concat(words.join(""), words.slice(0, 2).join(""));
    return [e, Math.min(...a.map((t) => distance(q, t)))];
  })
    .filter((x) => x[1] <= (q.length >= 5 ? 2 : 1))
    .sort((a, b) => a[1] - b[1])
    .slice(0, 5)
    .map((x) => x[0]);
}
function sharePanel() {
  if (!st.favorites.length) return "";
  return `<div class="panel sharePanel"><h3>Share saved titles</h3><p>Anyone with the link can see these ${st.favorites.length} titles. Your ratings, progress and notes stay here.</p>${btn(icon("share") + " Create link", "share", "secondary")}<div id="sharedURL"></div></div>`;
}
function makeLink() {
  const url = new URL(location.href);
  url.search = "";
  url.hash = "shared?ids=" + st.favorites.join(",");
  if (location.protocol === "file:")
    return toast("Open the hosted Atlas to share a link");
  $("#sharedURL").innerHTML =
    '<label for="copyUrl">Read-only list link</label><input id="copyUrl" readonly>' +
    btn("Copy link", "copy", "link");
  $("#copyUrl").value = url.href;
  $("#copyUrl").select();
}
function sharedPage() {
  const a = [
    ...new Set(
      (new URLSearchParams(location.hash.split("?")[1] || "").get("ids") || "")
        .slice(0, 800)
        .split(",")
        .map(Number)
        .filter((id) => Number.isInteger(id) && entry(id)),
    ),
  ];
  return (
    header(
      "Shared collection",
      "Shared picks",
      a.length
        ? "Choose a bookmark to add a title to your own list."
        : "This link has no valid titles.",
    ) +
    `<div class="grid movies">${a.map((i) => card(entry(i))).join("")}</div>`
  );
}
const localDay = (d) =>
  [d.getFullYear(), two(d.getMonth() + 1), two(d.getDate())].join("-");
let planChoice = "prep",
  planDate = "",
  interval = 1;
function planRows() {
  const list = (
    planChoice === "prep"
      ? prep.map((v) => entry(v[0]))
      : planChoice === "list"
        ? st.favorites.map(entry)
        : route()
  ).filter((e) => !e.mature && !done(e));
  return list
    .flatMap((e) => {
      let eps = units(e);
      return eps.length
        ? eps
            .filter((v) => !watchedParts(e).includes(v))
            .map((n) => [
              short(e) + " · " + epLabel(e) + " " + n,
              Math.round(e.minutes / eps.length),
              e.id,
            ])
        : [[short(e), e.minutes, e.id]];
    })
    .map(([name, min, id], i) => {
      const date = new Date(planDate + "T12:00:00");
      date.setDate(date.getDate() + i * interval);
      return { date, name, min, id };
    });
}
function planPreview() {
  const list = planRows(),
    date = (d) =>
      d.toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
  if (!list.length)
    return '<p class="callout">No remaining unflagged titles here. Choose another set or add titles to My list.</p>';
  if (!Number.isFinite(list.at(-1).date.getTime()))
    return "<p>Choose a valid start date.</p>";
  return `<div class="planMeta"><b>${list.length} sessions</b> · Finish by ${date(list.at(-1).date)}</div><div class="sessions">${list.map((r) => `<button data-action="detail:${r.id}"><small>${date(r.date)}</small><b>${esc(r.name)}</b><span>${fmt(r.min)}</span></button>`).join("")}</div>${btn(icon("calendar") + " Download calendar", "calendar", "primary")}`;
}
function planner() {
  const watched = E.filter(done),
    rated = Object.values(st.ratings),
    best = C.map((c) => [
      c.name,
      watched.filter((e) => e.chapter === c.id).length,
    ]).sort((a, b) => b[1] - a[1])[0];
  return (
    section("", "Watch stats", "Across all routes on this profile") +
    `<div class="stats">${[
      [st.watched.length, "Titles watched"],
      [hours(sum(E) - timeLeft(E)), "Time logged · est."],
      [
        rated.length
          ? (rated.reduce((x, y) => x + y, 0) / rated.length).toFixed(1) +
            " / 5"
          : "—",
        "Average rating",
      ],
      [best[1] ? esc(best[0]) : "—", "Top chapter"],
    ]
      .map(([v, k]) => `<div><small>${k}</small><b>${v}</b></div>`)
      .join("")}</div>
 <section id="plan">${section("", "Watch calendar", "One film or episode per viewing day. Completed and flagged titles are skipped. Episode lengths are estimates.")}
 <div class="dateFields"><label>Collection<select id="planSet">${[
   ["prep", "Road to Doomsday"],
   ["route", "My route"],
   ["list", "My list"],
 ]
   .map(
     ([v, t]) =>
       `<option value="${v}" ${v === planChoice ? "selected" : ""}>${t}</option>`,
   )
   .join("")}</select></label>
 <label>Starting on<input type="date" id="planDay" value="${esc(planDate)}"></label><label>Frequency<select id="planGap">${[1, 2, 7].map((v, i) => `<option value="${v}" ${interval === v ? "selected" : ""}>${["Daily", "Every other day", "Weekly"][i]}</option>`).join("")}</select></label></div><div id="planResults" aria-live="polite">${planPreview()}</div></section>`
  );
}
function downloadCalendar() {
  const day = (d) => localDay(d).replaceAll("-", ""),
    now = new Date()
      .toISOString()
      .replace(/[-:]/g, "")
      .replace(/\.\d+Z/, "Z");
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Multiverse Atlas//Watch plan//EN",
    "CALSCALE:GREGORIAN",
  ];
  function fold(s) {
    let result = "",
      n = 0;
    for (const ch of s) {
      let len = new TextEncoder().encode(ch).length;
      if (n + len > 74) {
        result += "\r\n ";
        n = 1;
      }
      result += ch;
      n += len;
    }
    return result;
  }
  for (const [i, r] of planRows().entries()) {
    let end = new Date(r.date);
    end.setDate(end.getDate() + 1);
    lines.push(
      "BEGIN:VEVENT",
      "UID:atlas-" + day(r.date) + "-" + r.id + "-" + i + "@multiverse.local",
      "DTSTAMP:" + now,
      "DTSTART;VALUE=DATE:" + day(r.date),
      "DTEND;VALUE=DATE:" + day(end),
      "TRANSP:TRANSPARENT",
      fold("SUMMARY:" + r.name.replace(/([,;\\])/g, "\\$1")),
      "DESCRIPTION:Estimated duration " + r.min + " minutes",
      "END:VEVENT",
    );
  }
  lines.push("END:VCALENDAR");
  const a = document.createElement("a");
  a.download = "Marvel-watch-calendar.ics";
  a.href = URL.createObjectURL(
    new Blob([lines.join("\r\n") + "\r\n"], {
      type: "text/calendar;charset=utf-8",
    }),
  );
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}
let planScroll = false,
  offlineReady = false,
  offlineSaving = false,
  servicePromise;
function offlineControl() {
  return !servicePromise
    ? "<p>Offline saving requires a compatible browser on HTTPS.</p>"
    : btn(
        offlineSaving
          ? "Saving…"
          : offlineReady
            ? "Saved · Refresh offline files"
            : "Save offline",
        "offline",
      );
}
async function saveOffline() {
  if (offlineSaving || !servicePromise) return;
  offlineSaving = true;
  const trigger = $('[data-action="offline"]');
  if (trigger) {
    trigger.disabled = true;
    trigger.textContent = "Saving…";
  }
  const message = (s) => {
    if ($("#offlineNote")) $("#offlineNote").textContent = s;
  };
  const finish = (ok) => {
    offlineSaving = false;
    offlineReady = ok;
    if ($('[data-action="offline"]'))
      $('[data-action="offline"]').disabled = false;
    let s = ok
      ? "Offline files saved. You can reopen this page without internet."
      : "Offline files could not be saved. Check your connection and available storage.";
    message(s);
    toast(s);
    if ($('[data-action="offline"]'))
      $('[data-action="offline"]').textContent = ok
        ? "Saved · Refresh offline files"
        : "Retry offline save";
  };
  try {
    const reg = await servicePromise;
    if (!reg) throw Error();
    message("Preparing offline files…");
    const activeSW = await Promise.race([
      navigator.serviceWorker.ready,
      new Promise((_, fail) => setTimeout(fail, 15000)),
    ]);
    const mc = new MessageChannel();
    mc.port1.onmessage = (ev) => {
      if (ev.data.status) message(ev.data.status);
      else finish(!!ev.data.done);
    };
    activeSW.active.postMessage("saveAtlas", [mc.port2]);
  } catch {
    finish(false);
  }
}
function editionAction(k, v) {
  switch (k) {
    case "offline":
      saveOffline();
      break;
    case "pickset":
      selectedSet = v;
      document
        .querySelectorAll(".premier .options button")
        .forEach((b) =>
          b.setAttribute("aria-pressed", b.dataset.action === "pickset:" + v),
        );
      $("#selections").innerHTML = homeSets[v]
        .map((i) => card(entry(i)))
        .join("");
      $("#selections").scrollLeft = 0;
      railState($("#selections"));
      break;
    case "browseSet":
      filter = {
        ...emptyFilter(),
        kind: { Films: "FILM", Series: "MCU TV", Specials: "SHORT" }[
          selectedSet
        ],
      };
      sort = "order";
      go("watch");
      break;
    case "changeLang": {
      st.lang = v;
      save();
      const note = $("#note")?.value,
        y = dialog.scrollTop;
      refresh();
      if (dialog.open && view) {
        show(view, false);
        if ($("#note") && note !== undefined) $("#note").value = note;
        dialog.scrollTop = y;
      }
      break;
    }
    case "audio":
      st.sound = !st.sound;
      if (st.sound) cue();
      save();
      settings();
      break;
    case "guard":
      st.protect = !st.protect;
      save();
      refresh();
      settings();
      break;
    case "profiles":
      show("profiles");
      break;
    case "viewer":
      switchUser(+v);
      break;
    case "newViewer":
      switchUser(profileInfo.names.length, "new");
      break;
    case "renameViewer":
      switchUser(profileInfo.current, "rename");
      break;
    case "versus":
      pairIDs = [+v, +v === 12 ? 31 : 12];
      go("compare");
      break;
    case "share":
      makeLink();
      break;
    case "copy":
      $("#copyUrl").select();
      if (navigator.clipboard?.writeText)
        navigator.clipboard.writeText($("#copyUrl").value).then(
          () => toast("Link copied"),
          () => toast("Select and copy the link above"),
        );
      else toast("Select and copy the link above");
      break;
    case "spatial":
      spatial = !spatial;
      zoomValue = 1;
      refresh();
      break;
    case "zoom":
      if (+v === 0 && spatial) {
        azimuth = 0;
        $("#azimuth").value = 0;
        projectRing();
        $(".orbitRange output").textContent = "0°";
      }
      zoomMap(+v);
      break;
    case "worlds": {
      const d = $("#worldCompare");
      d.hidden = !d.hidden;
      if (!d.hidden) {
        worldPair = [branch, branch === 0 ? 1 : 0];
        d.innerHTML = worldComparison();
        d.scrollIntoView({ block: "nearest" });
      }
      break;
    }
    case "locate":
      branch = +v;
      render();
      $(".map").scrollIntoView({ block: "start" });
      break;
    case "planPrep":
      planChoice = "prep";
      planScroll = true;
      go("journey");
      break;
    case "calendar":
      downloadCalendar();
      break;
    default:
      return false;
  }
  return true;
}
function bootAtlas() {
  planDate = localDay(new Date());
  const updateBar = () =>
    $("#mast").classList.toggle("solid", window.scrollY > 36);
  window.addEventListener("scroll", updateBar, { passive: true });
  updateBar();
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.matches("[data-pair]")) {
      pairIDs[+t.dataset.pair] = +t.value;
      render();
      document
        .querySelectorAll("[data-pair]")
        [+t.dataset.pair].focus({ preventScroll: true });
    }
    if (t.matches("[data-world]")) {
      worldPair[+t.dataset.world] = +t.value;
      $("#worldCompare").innerHTML = worldComparison();
      document
        .querySelectorAll("[data-world]")
        [+t.dataset.world].focus({ preventScroll: true });
    }
    if (t.closest(".dateFields")) {
      planDate = $("#planDay").value;
      planChoice = $("#planSet").value;
      interval = +$("#planGap").value;
      $("#planResults").innerHTML = planPreview();
    }
  });
  window.addEventListener("hashchange", () => {
    if (planScroll) {
      planScroll = false;
      requestAnimationFrame(() => $("#plan")?.scrollIntoView());
    }
  });
  if (
    "serviceWorker" in navigator &&
    /^https?:/.test(location.protocol) &&
    window.isSecureContext
  ) {
    servicePromise = navigator.serviceWorker
      .register("./sw.js", { scope: "./", updateViaCache: "none" })
      .catch(() => null);
  }
}

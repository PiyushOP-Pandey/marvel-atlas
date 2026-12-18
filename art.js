const groupedArt = {
  b1: "b0",
  b2: "b0",
  b5: "b0",
  b7: "b0",
  b8: "b0",
  b10: "b0",
  b12: "b0",
  b16: "b0",
  b18: "b0",
  b22: "b1",
  b23: "b1",
  b26: "b1",
  b33: "b1",
  b38: "b1",
  b43: "b1",
  b44: "b1",
  b48: "b1",
  b51: "b1",
  b63: "b2",
  b68: "b2",
  b74: "b2",
  b75: "b2",
  b76: "b2",
  b77: "b2",
  b79: "b2",
  b80: "b2",
  b81: "b2",
  b82: "b3",
  b92: "b3",
  b94: "b3",
  b99: "b3",
  b104: "b3",
  b105: "b3",
  b117: "b3",
  b120: "b3",
  b123: "b3",
  b124: "b4",
  b126: "b4",
  b127: "b4",
  b131: "b4",
  b134: "b4",
  b135: "b4",
  b137: "b4",
  b141: "b4",
  b145: "b4",
  b146: "b5",
  b147: "b5",
  b149: "b5",
  b156: "b5",
  b163: "b5",
  b176: "b5",
  p2: "p0",
  p3: "p0",
  p4: "p0",
  p5: "p0",
  p6: "p0",
  p9: "p0",
  p10: "p0",
  p11: "p0",
  p12: "p0",
  p13: "p1",
  p15: "p1",
  p16: "p1",
  p20: "p1",
  p22: "p1",
  p23: "p1",
  p25: "p1",
  p26: "p1",
  p28: "p1",
  p33: "p2",
  p35: "p2",
  p37: "p2",
  p39: "p2",
  p41: "p2",
  p42: "p2",
  p43: "p2",
  p45: "p2",
  p46: "p2",
  p48: "p3",
  p49: "p3",
  p52: "p3",
  p56: "p3",
  p58: "p3",
  p63: "p3",
  p69: "p3",
  p73: "p3",
  p74: "p3",
  p75: "p4",
  p76: "p4",
  p77: "p4",
  p78: "p4",
  p80: "p4",
  p81: "p4",
  p82: "p4",
  p83: "p4",
  p84: "p4",
  p85: "p5",
  p86: "p5",
  p87: "p5",
  p88: "p5",
  p90: "p5",
  p91: "p5",
  p92: "p5",
  p93: "p5",
  p94: "p5",
  p95: "p6",
  p96: "p6",
  p97: "p6",
  p98: "p6",
  p99: "p6",
  p100: "p6",
  p101: "p6",
  p102: "p6",
  p103: "p6",
  p104: "p7",
  p105: "p7",
  p106: "p7",
  p107: "p7",
  p108: "p7",
  p109: "p7",
  p110: "p7",
  p111: "p7",
  p112: "p7",
  p113: "p8",
  p114: "p8",
  p115: "p8",
  p116: "p8",
  p117: "p8",
  p119: "p8",
  p120: "p8",
  p121: "p8",
  p122: "p8",
  p123: "p9",
  p124: "p9",
  p125: "p9",
  p126: "p9",
  p128: "p9",
  p131: "p9",
  p133: "p9",
  p134: "p9",
  p135: "p9",
  p137: "p10",
  p138: "p10",
  p139: "p10",
  p140: "p10",
  p141: "p10",
  p142: "p10",
  p144: "p10",
  p146: "p10",
  p147: "p10",
  p148: "p11",
  p150: "p11",
  p151: "p11",
  p152: "p11",
  p154: "p11",
  p156: "p11",
  p157: "p11",
  p158: "p11",
  p159: "p11",
  p160: "p12",
  p161: "p12",
  p162: "p12",
  p163: "p12",
  p164: "p12",
  p165: "p12",
  p166: "p12",
  p167: "p12",
  p168: "p12",
  p169: "p13",
  p170: "p13",
  p171: "p13",
  p172: "p13",
  p173: "p13",
  p174: "p13",
  p175: "p13",
  p176: "p13",
  p177: "p13",
  h11: "h0",
  h12: "h0",
  h13: "h0",
  h14: "h0",
  h15: "h0",
  h16: "h0",
  h17: "h0",
  h18: "h0",
  h20: "h0",
  h21: "h1",
  h22: "h1",
  h23: "h1",
  h24: "h1",
  h26: "h1",
  h27: "h1",
  h28: "h1",
  h29: "h1",
  h31: "h1",
  h32: "h2",
  e0: "e0",
  e1: "e0",
  e2: "e0",
  e3: "e0",
  e4: "e0",
  e5: "e0",
  e6: "e0",
  e7: "e0",
  e8: "e0",
  e9: "e1",
  e10: "e1",
  e11: "e1",
  g0: "g0",
  g1: "g0",
  g2: "g0",
  g3: "g0",
  g4: "g0",
  g5: "g0",
  g6: "g0",
  g7: "g0",
  g8: "g0",
  g9: "g1",
  f52: "f0",
};
// Only near-viewport groups are fetched, including when opened directly from disk.
const loadedArt = new Map(),
  pendingArt = new Set();
function src(k) {
  return (
    loadedArt.get(k) ||
    "assets/" + k + (k === "brand" || k === "studios" ? ".svg" : ".webp")
  );
}
function img(k, alt = "", lazy = true, cls = "") {
  const delayed = groupedArt[k] && !loadedArt.has(k);
  return `<img class="${cls}" ${lazy ? 'loading="lazy"' : 'decoding="async"'} alt="${esc(alt)}" ${delayed ? 'data-art="' + k + '"' : 'src="' + src(k) + '"'}>`;
}
function album(group) {
  for (const [name, bytes] of Object.entries(group)) {
    loadedArt.set(name, "data:image/webp;base64," + bytes);
    for (const image of document.querySelectorAll(
      'img[data-art="' + name + '"]',
    ))
      attachArt(image);
  }
}
function attachArt(image) {
  let k = image.dataset.art;
  if (!k || !image.isConnected) return;
  artObserver?.unobserve(image);
  if (loadedArt.has(k)) {
    image.src = src(k);
    delete image.dataset.art;
    return;
  }
  const group = groupedArt[k];
  if (!group || pendingArt.has(group)) return;
  pendingArt.add(group);
  const script = document.createElement("script");
  script.src = "assets/" + group + ".js";
  script.onerror = () => {
    pendingArt.delete(group);
    script.remove();
  };
  document.head.append(script);
}
const artObserver =
  typeof IntersectionObserver !== "undefined"
    ? new IntersectionObserver(
        (entries) => {
          for (const row of entries)
            if (row.isIntersecting) attachArt(row.target);
        },
        { rootMargin: "140px 60px" },
      )
    : null;
function queueArt(node) {
  if (node.nodeType !== 1) return;
  const q = (el) => {
    if (!artObserver || el.loading !== "lazy") attachArt(el);
    else artObserver.observe(el);
  };
  if (node.matches("img[data-art]")) q(node);
  node.querySelectorAll("img[data-art]").forEach(q);
}
new MutationObserver((logs) =>
  logs.forEach((log) => {
    log.addedNodes.forEach(queueArt);
    if (artObserver)
      log.removedNodes.forEach((n) => {
        if (n.nodeType === 1) {
          artObserver.unobserve(n);
          n.querySelectorAll("img[data-art]").forEach((el) =>
            artObserver.unobserve(el),
          );
        }
      });
  }),
).observe(document.body, { childList: true, subtree: true });
window.addEventListener("online", () => queueArt(document.body));

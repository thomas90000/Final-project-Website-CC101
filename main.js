"use strict";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* ---------- Mobile nav ---------- */
const toggle = $(".nav-toggle"), nav = $("#nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
$$("#nav a").forEach(a => a.addEventListener("click", () => { nav.classList.remove("open"); toggle.setAttribute("aria-expanded", false); }));

/* Highlight nav link of the section in view */
const links = $$("#nav a");
const spy = new IntersectionObserver(entries => entries.forEach(e => {
  if (e.isIntersecting) links.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
}), { rootMargin: "-45% 0px -50% 0px" });
$$("main section[id]").forEach(s => spy.observe(s));

/* ---------- 3D cube (hero) ---------- */
const FACE_COLORS = { f: "var(--green)", b: "var(--blue)", r: "var(--red)", l: "var(--orange)", u: "var(--white)", d: "var(--yellow)" };
const cube = $("#cube"), scene = $("#scene");
Object.entries(FACE_COLORS).forEach(([k, c]) => {
  const f = document.createElement("div");
  f.className = "face " + k;
  f.innerHTML = "<i></i>".repeat(9);
  $$("i", f).forEach(i => { i.style.background = c; });
  cube.appendChild(f);
});
cube.classList.add("spin");
let rx = -24, ry = -35, dragging = false, lx = 0, ly = 0;
const draw = () => { cube.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`; };
scene.addEventListener("pointerdown", e => {
  dragging = true; lx = e.clientX; ly = e.clientY; scene.setPointerCapture(e.pointerId);
  const m = new DOMMatrix(getComputedStyle(cube).transform); // keep current angle
  ry = Math.atan2(m.m13, m.m11) * 180 / Math.PI || ry;
  cube.classList.remove("spin"); draw();
});
scene.addEventListener("pointermove", e => {
  if (!dragging) return;
  ry += (e.clientX - lx) * .6; rx = Math.max(-80, Math.min(80, rx - (e.clientY - ly) * .6));
  lx = e.clientX; ly = e.clientY; draw();
});
["pointerup", "pointercancel"].forEach(t => scene.addEventListener(t, () => { dragging = false; }));
scene.addEventListener("dblclick", () => { cube.style.transform = ""; cube.classList.add("spin"); });

/* ---------- Tabs ---------- */
$$('[role="tab"]').forEach(tab => tab.addEventListener("click", () => {
  $$('[role="tab"]').forEach(t => {
    const on = t === tab;
    t.setAttribute("aria-selected", on);
    $("#" + t.getAttribute("aria-controls")).hidden = !on;
  });
}));

/* ---------- Algorithm cards ---------- */
function algCard(a) {
  const el = document.createElement("article");
  el.className = "alg";
  el.innerHTML = `<h4>${a.name}<small>${a.group}</small></h4><code>${a.alg}</code><p>${a.tip}</p>`;
  const btn = document.createElement("button");
  btn.className = "copy"; btn.textContent = "Copy";
  btn.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(a.alg); btn.textContent = "Copied"; btn.classList.add("done"); }
    catch { btn.textContent = "Press Ctrl+C"; }
    setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("done"); }, 1500);
  });
  el.appendChild(btn);
  return el;
}
OLL_2LOOK.forEach(a => $("#oll-list").appendChild(algCard(a)));

let filter = "all";
function renderPLL() {
  const q = $("#search").value.trim().toLowerCase();
  const list = PLL.filter(p => (filter === "all" || p.group === filter) && (!q || p.name.toLowerCase().includes(q)));
  const box = $("#pll-list");
  box.replaceChildren(...list.map(algCard));
  $("#pll-empty").hidden = list.length > 0;
}
$("#search").addEventListener("input", renderPLL);
$$(".chip").forEach(c => c.addEventListener("click", () => {
  $$(".chip").forEach(x => x.classList.toggle("active", x === c));
  filter = c.dataset.f; renderPLL();
}));
renderPLL();

/* ---------- T-perm chunk trainer ---------- */
const chunkBox = $("#chunks");
T_CHUNKS.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "chunk";
  b.innerHTML = `<b>Chunk ${i + 1}</b><code>${c.moves}</code>`;
  b.addEventListener("click", () => {
    $$(".chunk").forEach(x => x.classList.remove("active"));
    b.classList.remove("hidden"); b.classList.add("active");
    $("#chunk-msg").textContent = c.tip;
  });
  chunkBox.appendChild(b);
});
$("#chunk-hide").addEventListener("click", () => {
  $$(".chunk").forEach(c => { c.classList.add("hidden"); c.classList.remove("active"); });
  $("#chunk-msg").textContent = "Say each chunk out loud, then tap it to check.";
});
$("#chunk-show").addEventListener("click", () => {
  $$(".chunk").forEach(c => c.classList.remove("hidden", "active"));
  $("#chunk-msg").textContent = "Tap a chunk to read its tip.";
});

/* ---------- Flashcard drill ---------- */
let card = null;
$("#drill-next").addEventListener("click", () => {
  let next; do { next = PLL[Math.floor(Math.random() * PLL.length)]; } while (next === card && PLL.length > 1);
  card = next;
  $("#drill-q").textContent = card.name + "-perm";
  $("#drill-a").hidden = true; $("#drill-a").innerHTML = `<code>${card.alg}</code>`;
});
$("#drill-reveal").addEventListener("click", () => {
  if (!card) return $("#drill-q").textContent = "Click Next card first.";
  $("#drill-a").hidden = false;
});

/* ---------- Scramble generator ---------- */
const FACES = ["U", "D", "R", "L", "F", "B"], MODS = ["", "'", "2"];
const axis = f => "UD".includes(f) ? 0 : "RL".includes(f) ? 1 : 2;
function makeScramble(n = 20) {
  const out = []; let last = "", prev = "";
  while (out.length < n) {
    const f = FACES[Math.floor(Math.random() * 6)];
    if (f === last || (axis(f) === axis(last) && f === prev)) continue; // no repeats on same face or axis pairs
    prev = last; last = f; out.push(f + MODS[Math.floor(Math.random() * 3)]);
  }
  return out.join(" ");
}
const scrambleEl = $("#scramble");
const newScramble = () => { scrambleEl.textContent = makeScramble(); };
$("#new-scramble").addEventListener("click", newScramble);
newScramble();

/* ---------- Timer ---------- */
const timerEl = $("#timer");
let state = "idle", t0 = 0, raf = 0, times = [];
const fmt = ms => (ms / 1000).toFixed(2);
function tick() { timerEl.textContent = fmt(performance.now() - t0); raf = requestAnimationFrame(tick); }
function start() { state = "running"; timerEl.classList.remove("ready"); timerEl.classList.add("running"); t0 = performance.now(); tick(); }
function stop() {
  cancelAnimationFrame(raf); const t = performance.now() - t0;
  state = "idle"; timerEl.classList.remove("running"); timerEl.textContent = fmt(t);
  times.push(t); renderTimes(); newScramble();
}
function renderTimes() {
  $("#times").replaceChildren(...times.slice(-12).map(t => Object.assign(document.createElement("li"), { textContent: fmt(t) })));
  const best = times.length ? fmt(Math.min(...times)) : "–";
  let ao5 = "–";
  if (times.length >= 5) { // WCA: drop best and worst of last 5
    const l = times.slice(-5).sort((a, b) => a - b);
    ao5 = fmt((l[1] + l[2] + l[3]) / 3);
  }
  $("#stats").textContent = `Best: ${best} · Average of 5: ${ao5}`;
}
document.addEventListener("keydown", e => {
  if (e.code !== "Space" || /INPUT|TEXTAREA/.test(document.activeElement.tagName)) return;
  e.preventDefault();
  if (state === "running") stop();
  else if (state === "idle" && !e.repeat) { state = "ready"; timerEl.classList.add("ready"); }
});
document.addEventListener("keyup", e => {
  if (e.code === "Space" && state === "ready") start();
});
timerEl.addEventListener("click", e => {
  if (e.detail === 0) return; // keyboard-generated click already handled
  if (state === "running") stop(); else if (state === "idle") start();
});
$("#reset-times").addEventListener("click", () => { times = []; timerEl.textContent = "0.00"; renderTimes(); });

/* ---------- Join form validation ---------- */
$("#join").addEventListener("submit", e => {
  e.preventDefault();
  const email = $("#email"), msg = $("#form-msg");
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value);
  msg.className = "form-msg " + (ok ? "ok" : "error");
  msg.textContent = ok ? "You're in. Welcome to CubeHub!" : "Enter a valid email address, like you@example.com.";
  if (ok) email.value = "";
});

$("#year").textContent = new Date().getFullYear();

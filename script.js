/* ===== EDIT ME: contact details & project links ===== */
const CONFIG = {
  email: "hello@example.com",
  whatsapp: "910000000000",           // country code + number, digits only
  whatsappText: "Hi Nexora, I'd like to start a project.",
  instagram: "https://instagram.com/",
  projects: [                         // placeholder URLs – replace with real ones
    "https://example.com/wedding",
    "https://example.com/automation",
    "https://example.com/business"
  ]
};

(() => {
  "use strict";
  const $ = s => document.querySelector(s);
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- Wire config into links ---- */
  const links = {
    email: "mailto:" + CONFIG.email + "?subject=New%20project",
    whatsapp: "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(CONFIG.whatsappText),
    instagram: CONFIG.instagram
  };
  document.querySelectorAll("[data-link]").forEach(a => a.href = links[a.dataset.link]);
  document.querySelectorAll("[data-project]").forEach(a => a.href = CONFIG.projects[a.dataset.project]);
  $("#year").textContent = new Date().getFullYear();

  /* ---- Mobile nav ---- */
  const burger = $(".burger"), nav = $("#nav");
  const setNav = open => {
    nav.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  burger.addEventListener("click", () => setNav(!nav.classList.contains("open")));
  nav.addEventListener("click", e => { if (e.target.tagName === "A") setNav(false); });

  /* ---- Scroll reveals ---- */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: .15 }) : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  /* ---- Intro copy ---- */
  const SCREENS = [
    ["ARE YOU STUCK", "ON WEBSITE?"],
    ["DOES YOUR BUSINESS", "NEED A WEBSITE?"],
    ["DOES YOUR BRAND", "NEED A DIGITAL IDENTITY?"],
    ["LOOKING FOR A", "SMART WEB SOLUTION?"],
    ["YOU ARE", "IN THE RIGHT PLACE."],
    ["WE BUILD.", "YOU GROW."]
  ];
  const msg = $("#msg"), after = $("#after"), skip = $("#skip"), pend = $("#pend");
  let idx = 0, introDone = false;

  function show(i) {
    const lines = SCREENS[i];
    msg.classList.remove("out");
    msg.classList.toggle("final", i === SCREENS.length - 1);
    msg.innerHTML = lines.map(t => '<span class="l"><span></span></span>').join("");
    msg.querySelectorAll(".l>span").forEach((s, n) => s.textContent = lines[n]);
  }
  function next() {
    if (introDone || idx >= SCREENS.length - 1) return;
    msg.classList.add("out");
    const i = ++idx;
    setTimeout(() => { if (!introDone) show(i); }, 250);
    if (i === SCREENS.length - 1) setTimeout(finish, 1900);
  }
  function finish() {
    if (introDone) return;
    introDone = true;
    idx = SCREENS.length - 1;
    show(idx);
    after.classList.add("show");
    skip.hidden = true;
  }
  skip.addEventListener("click", finish);

  /* ---- Pendulum physics: θ'' = -(g/L)·sin θ − c·θ' ---- */
  const W2 = 3.05;            // g/L → period ≈ 3.6 s
  let theta = reduce ? .08 : .62, omega = 0, last = performance.now();
  const IDLE = .09;           // idle amplitude (rad)

  function draw() { pend.style.transform = "rotate(" + theta + "rad)"; }

  if (reduce) { finish(); draw(); return; }

  show(0);
  draw();
  function frame(now) {
    let dt = Math.min((now - last) / 1000, .033); last = now;
    const steps = 2, h = dt / steps;
    for (let k = 0; k < steps; k++) {
      // damp only after the intro, and only while above idle amplitude
      const c = introDone && Math.abs(theta) > IDLE ? .55 : 0;
      const prev = omega;
      omega += (-W2 * Math.sin(theta) - c * omega) * h;
      theta += omega * h;
      if (!introDone && prev * omega < 0) next();   // swing extreme → next message
    }
    draw();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
  document.addEventListener("visibilitychange", () => { last = performance.now(); });
})();

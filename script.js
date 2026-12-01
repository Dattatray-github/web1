/* RM WEB SOLUTIONS — edit the values in SITE_CONFIG to personalise the site. */
const SITE_CONFIG = {
  email: "dattashahane1405@gmail.com",                 // Replace with your business email
  whatsapp: "919960302198",                      // Country code + number, digits only
  instagram: "https://instagram.com/",            // Replace with your Instagram profile
  projects: {
    wedding: "https://dattatray-github.github.io/WeddingInvite-3/#rsvp",
    automation: "https://smart-automation-and-design.in/",
    business: "#contact"
  }
};

(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pendulum = document.getElementById("pendulum");
  const heading = document.getElementById("intro-heading");
  const kicker = document.getElementById("intro-kicker");
  const sub = document.getElementById("intro-sub");
  const skip = document.getElementById("skip-intro");
  const heroIndex = document.querySelector(".hero-index");
  const intro = [
    ["ARE YOU STUCK<br>ON A WEBSITE?", "A BETTER DIGITAL PRESENCE STARTS HERE", "Let's make the internet work for you."],
    ["DOES YOUR BUSINESS<br>NEED A WEBSITE?", "YOUR NEXT CUSTOMER IS ONLINE", "Make the first impression count."],
    ["DOES YOUR BRAND NEED<br>A DIGITAL IDENTITY?", "LOOK LIKE YOU MEAN BUSINESS", "Distinctive by design. Built to perform."],
    ["LOOKING FOR A<br>SMART WEB SOLUTION?", "THOUGHTFUL DESIGN. USEFUL TECHNOLOGY.", "One good idea can change everything."],
    ["YOU ARE IN THE<br>RIGHT PLACE.", "WELCOME TO RM WEB SOLUTIONS", "Events Invitations. Business Websites. Custom Software Solutions."],
    ["WE BUILD.<br>YOU GROW.", "RM WEB SOLUTIONS", "Events Invitations. Business Websites. Custom Software Solutions."]
  ];
  let frame = 0, frameTimer = null, animationId = null, start = 0;
  const duration = 1550;
  let currentAngle = 0;

  function paintFrame(index) {
    heading.classList.remove("in");
    heading.classList.add("out");
    window.setTimeout(() => {
      heading.innerHTML = intro[index][0];
      kicker.textContent = intro[index][1];
      sub.textContent = intro[index][2];
      heading.classList.remove("out");
      void heading.offsetWidth;
      heading.classList.add("in");
      heroIndex.textContent = `01 / 0${Math.min(index + 1, 6)}`;
    }, reducedMotion ? 0 : 330);
  }
  function finishIntro() {
    if (frameTimer) clearInterval(frameTimer);
    frame = 5;
    paintFrame(5);
    skip.hidden = true;
    document.querySelector(".intro-reveal").classList.add("is-visible");
  }
  function startIntro() {
    if (reducedMotion) { finishIntro(); return; }
    paintFrame(0);
    frameTimer = window.setInterval(() => {
      frame++;
      if (frame >= intro.length) { finishIntro(); return; }
      paintFrame(frame);
    }, duration);
  }
  skip.addEventListener("click", finishIntro);

  // Small-angle physical pendulum approximation: theta(t) = A cos(sqrt(g/L) t).
  // The damped term lets the pendulum settle naturally after the opening sequence.
  function animatePendulum(now) {
    if (!start) start = now;
    const t = (now - start) / 1000;
    const frequency = 2.15; // radians/second; tuned for a calm, readable swing
    const damping = t < 10 ? 1 : Math.exp(-(t - 10) * 0.75);
    const amplitude = (t < 10 ? 0.31 : 0.31 * damping);
    currentAngle = amplitude * Math.cos(frequency * t);
    if (pendulum && !reducedMotion) pendulum.style.transform = `rotate(${currentAngle}rad)`;
    if (!reducedMotion) animationId = requestAnimationFrame(animatePendulum);
  }
  if (reducedMotion) {
    pendulum.style.transform = "rotate(0deg)";
    skip.hidden = true;
  } else {
    animationId = requestAnimationFrame(animatePendulum);
  }
  startIntro();

  // Centralised contact and project links.
  const emailUrl = `mailto:${SITE_CONFIG.email}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsapp}`;
  ["email-cta", "footer-email"].forEach(id => document.getElementById(id).href = emailUrl);
  ["whatsapp-cta", "footer-whatsapp"].forEach(id => document.getElementById(id).href = whatsappUrl);
  document.getElementById("footer-instagram").href = SITE_CONFIG.instagram;
  document.querySelectorAll("[data-project]").forEach(link => {
    const url = SITE_CONFIG.projects[link.dataset.project];
    link.href = url || "#";
    if (!url || url === "#") {
      link.addEventListener("click", event => event.preventDefault());
      link.setAttribute("aria-disabled", "true");
    }
  });
  document.getElementById("year").textContent = new Date().getFullYear();

  // Mobile navigation.
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    toggle.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    nav.classList.toggle("open", !open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation");
  }));

  // Three-circle service selector: the selected circle is always brought to the centre.
  const orbit = document.getElementById("service-orbit");
  const orbitTrack = document.getElementById("orbit-track");
  if (orbit && orbitTrack) {
    const cards = Array.from(orbitTrack.querySelectorAll("[data-service-card]"));
    const dots = Array.from(orbit.querySelectorAll("[data-orbit-to]"));
    let active = 0, pointerStart = null;
    const wrap = value => (value + cards.length) % cards.length;
    function showService(index) {
      active = wrap(index);
      // Order previous / active / next, keeping the active circle visually centred.
      const order = [wrap(active - 1), active, wrap(active + 1)];
      order.forEach(i => orbitTrack.appendChild(cards[i]));
      cards.forEach((card, i) => {
        const selected = i === active;
        card.classList.toggle("is-active", selected);
        card.classList.toggle("orbit-prev", i === wrap(active - 1));
        card.classList.toggle("orbit-next", i === wrap(active + 1));
        card.setAttribute("aria-current", selected ? "true" : "false");
        card.style.order = String(order.indexOf(i));
      });
      dots.forEach((dot, i) => {
        const selected = i === active;
        dot.classList.toggle("is-active", selected);
        dot.setAttribute("aria-pressed", String(selected));
      });
      const count = document.getElementById("orbit-count");
      if (count) count.textContent = `0${active + 1} / 0${cards.length}`;
    }
    document.getElementById("orbit-prev")?.addEventListener("click", () => showService(active - 1));
    document.getElementById("orbit-next")?.addEventListener("click", () => showService(active + 1));
    dots.forEach(dot => dot.addEventListener("click", () => showService(Number(dot.dataset.orbitTo))));
    cards.forEach((card, i) => {
      card.addEventListener("click", event => {
        if (event.target.closest("a")) return;
        showService(i);
      });
      card.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") { event.preventDefault(); showService(i); }
      });
    });
    orbitTrack.addEventListener("pointerdown", event => { pointerStart = event.clientX; });
    orbitTrack.addEventListener("pointerup", event => {
      if (pointerStart === null) return;
      const delta = event.clientX - pointerStart;
      if (Math.abs(delta) > 45) showService(active + (delta < 0 ? 1 : -1));
      pointerStart = null;
    });
    orbitTrack.addEventListener("pointercancel", () => { pointerStart = null; });
    document.addEventListener("keydown", event => {
      if (!orbit.contains(document.activeElement)) return;
      if (event.key === "ArrowLeft") showService(active - 1);
      if (event.key === "ArrowRight") showService(active + 1);
    });
    showService(0);
  }

  // Reveal sections as they enter the viewport.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add("is-visible"));
  }

  // Avoid leaving a scheduled animation alive if the page is hidden.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && animationId) cancelAnimationFrame(animationId);
    else if (!document.hidden && !reducedMotion) {
      start = 0;
      animationId = requestAnimationFrame(animatePendulum);
    }
  });
})();

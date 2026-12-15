document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Dark mode toggle (remembered) ---------- */
  const themeBtn = document.getElementById("theme-btn");
  try {
    if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
  } catch (e) {}
  const syncThemeLabel = () => {
    if (themeBtn) themeBtn.textContent = document.body.classList.contains("dark") ? "☀️ Light mode" : "🌙 Dark mode";
  };
  syncThemeLabel();
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      document.body.classList.toggle("dark");
      try {
        localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
      } catch (e) {}
      syncThemeLabel();
    });
  }

  /* ---------- Scroll-in animation for cards ---------- */
  const boxes = document.querySelectorAll(".box");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    boxes.forEach((b, i) => {
      b.style.transitionDelay = (i * 0.08) + "s";
      io.observe(b);
    });
  } else {
    boxes.forEach((b) => b.classList.add("visible"));
  }

  /* ---------- Typing effect on the home page title ---------- */
  const typing = document.getElementById("typing");
  if (typing) {
    const text = typing.dataset.text;
    typing.textContent = "";
    let i = 0;
    const type = () => {
      if (i < text.length) {
        typing.textContent += text.charAt(i++);
        setTimeout(type, 70);
      }
    };
    type();
  }

  /* ---------- Click-a-fact: random fact button ---------- */
  const factBtn = document.getElementById("fact-btn");
  const factOut = document.getElementById("fact-output");
  if (factBtn && factOut) {
    const facts = [
      "I'm the wiring repairman of the house. ⚡",
      "I prefer deep talks over small ones.",
      "I picked computer science because nothing else fit what I wanted.",
      "Most of my energy goes into conversations with my own mind.",
      "I like designing random blueprints for things that probably shouldn't exist yet.",
      "I'm into local AI tools: running models on my own hardware."
    ];
    let last = -1;
    factBtn.addEventListener("click", () => {
      let n;
      do { n = Math.floor(Math.random() * facts.length); } while (n === last);
      last = n;
      factOut.style.opacity = 0;
      setTimeout(() => {
        factOut.textContent = facts[n];
        factOut.style.opacity = 1;
      }, 200);
    });
  }

  /* ---------- Click counter ---------- */
  const counterBtn = document.getElementById("counter-btn");
  const counter = document.getElementById("counter");
  if (counterBtn && counter) {
    let count = 0;
    counterBtn.addEventListener("click", () => {
      count++;
      counter.textContent = count;
      counter.animate(
        [{ transform: "scale(1.6)" }, { transform: "scale(1)" }],
        { duration: 250, easing: "ease-out" }
      );
      if (count === 10) counter.textContent = "10 🎉";
    });
  }

  /* ---------- Lightbox: click a picture to zoom ---------- */
  const lightbox = document.getElementById("lightbox");
  if (lightbox) {
    const lbImg = lightbox.querySelector("img");
    const lbCap = document.getElementById("lightbox-caption");
    const close = () => {
      lightbox.classList.remove("open");
      lbImg.classList.remove("zoomed");
    };

    document.querySelectorAll(".gallery-img").forEach((img) => {
      img.addEventListener("click", () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        const cap = img.closest("figure").querySelector("figcaption");
        lbCap.textContent = cap ? cap.textContent : "";
        lightbox.classList.add("open");
      });
    });

    // click the picture itself to toggle extra zoom; click the dark area or X to close
    lbImg.addEventListener("click", (e) => {
      e.stopPropagation();
      lbImg.classList.toggle("zoomed");
    });
    lightbox.addEventListener("click", close);
    document.getElementById("lightbox-close").addEventListener("click", close);
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  }
});

/* ================= Added: skills, project filter, contact form ================= */
document.addEventListener("DOMContentLoaded", () => {

  /* ---------- Skill bars: fill up when scrolled into view ---------- */
  const fills = document.querySelectorAll(".skill-fill");
  if (fills.length) {
    const fillObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.width = entry.target.dataset.level + "%";
          fillObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });
    fills.forEach((f) => fillObserver.observe(f));
  }

  /* ---------- Project filter: show only the chosen category ---------- */
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll(".project");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const chosen = btn.dataset.filter;
      projects.forEach((p) => {
        const show = chosen === "all" || p.dataset.category === chosen;
        p.classList.toggle("hidden", !show);
      });
    });
  });

  /* ---------- Contact form: shows a confirmation without reloading ---------- */
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (form && status) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();                       // stay on the page
      const name = document.getElementById("c-name").value.trim();
      status.textContent = "Thanks, " + name + "! Your message was received. 🎉";
      form.reset();
    });
  }
});

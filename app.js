// app.js
(() => {
  const toc = document.getElementById("toc");
  const tocBtn = document.getElementById("tocBtn");
  const tocClose = document.getElementById("tocClose");
  const progressBar = document.getElementById("progressBar");
  const fontBtn = document.getElementById("fontBtn");

  const openToc = () => {
    toc.classList.add("is-open");
    toc.setAttribute("aria-hidden", "false");
    tocBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  };

  const closeToc = () => {
    toc.classList.remove("is-open");
    toc.setAttribute("aria-hidden", "true");
    tocBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  tocBtn?.addEventListener("click", () => {
    toc.classList.contains("is-open") ? closeToc() : openToc();
  });

  tocClose?.addEventListener("click", closeToc);

  toc?.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    e.preventDefault();
    const id = a.getAttribute("href");
    const el = document.querySelector(id);
    if (el) {
      closeToc();
      setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 40);
    }
  });

  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const href = a.getAttribute("href");
    const el = document.querySelector(href);
    if (!el) return;
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  const updateProgress = () => {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const scrollHeight = doc.scrollHeight - window.innerHeight;
    const pct = scrollHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / scrollHeight) * 100)) : 0;
    if (progressBar) progressBar.style.width = pct.toFixed(2) + "%";
  };
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  // Font size toggle: 1.00 -> 1.08 -> 1.16 -> back
  const scales = [1, 1.08, 1.16];
  let idx = 0;

  const applyScale = (s) => {
    document.documentElement.style.setProperty("--scale", String(s));
    localStorage.setItem("rb_scale", String(s));
  };

  const saved = parseFloat(localStorage.getItem("rb_scale") || "1");
  const found = scales.findIndex(v => Math.abs(v - saved) < 0.001);
  idx = found >= 0 ? found : 0;
  applyScale(scales[idx]);

  fontBtn?.addEventListener("click", () => {
    idx = (idx + 1) % scales.length;
    applyScale(scales[idx]);
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toc.classList.contains("is-open")) closeToc();
  });

  document.addEventListener("click", (e) => {
    if (!toc.classList.contains("is-open")) return;
    const inside = e.target.closest("#toc") || e.target.closest("#tocBtn");
    if (!inside) closeToc();
  });
})();

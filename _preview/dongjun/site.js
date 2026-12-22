// Common interactions for the static site and the standalone preview.
(() => {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const home = $("#home");
  const bar = $(".mast");
  const menu = $("#menu");
  const toggle = $("#menu-button");

  // Keep each list aligned after a font swap, a line wrap or a change of viewport.
  // Observe the natural text boxes, not the grid tracks that receive the shared sizes.
  let paperSizes;
  function observePapers(list) {
    const titles = [...list.querySelectorAll(".paper h3")];
    const authors = [...list.querySelectorAll(".paper .authors")];
    const height = (elements) => Math.max(...elements.map((el) => el.getBoundingClientRect().height)) + "px";
    function align() {
      const titleSpace = height(titles);
      const authorSpace = height(authors);
      list.style.setProperty("--title-space", titleSpace);
      list.style.setProperty("--author-space", authorSpace);
    }
    align();
    const observer = new ResizeObserver(align);
    for (const el of [...titles, ...authors]) observer.observe(el);
    return observer;
  }
  function bindPage() {
    openMenu(false);
    paperSizes?.disconnect();
    const list = $("#main > :not([hidden]) .paper")?.closest(".records");
    paperSizes = list && observePapers(list);
    const button = $("#cv-toggle");
    if (button) {
      button.setAttribute("aria-expanded", "false");
      button.onclick = () => button.setAttribute("aria-expanded", String(button.getAttribute("aria-expanded") !== "true"));
      $("#cv-sections").onclick = () => button.setAttribute("aria-expanded", "false");
    }
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const goTop = () => window.scrollTo({ top: 0, behavior: reduced.matches ? "instant" : "smooth" });
  function updateBar() {
    bar.classList.toggle("on-cover", Boolean(home && !home.hidden && scrollY < 32 && !menu.classList.contains("open")));
  }
  function openMenu(open) {
    menu.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.querySelector("path").setAttribute("d", open ? "m5 5 14 14M5 19 19 5" : "M3 7h18M3 16h18");
    updateBar();
  }
  function theme(dark) {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    $("#theme").setAttribute("aria-pressed", String(dark));
  }
  try {
    theme(localStorage.getItem("dj-preview-theme") === "dark");
  } catch {
    theme(false);
  }
  $("#theme").onclick = () => {
    theme(document.documentElement.dataset.theme !== "dark");
    try {
      localStorage.setItem("dj-preview-theme", document.documentElement.dataset.theme);
    } catch {}
  };
  toggle.onclick = () => {
    openMenu(!menu.classList.contains("open"));
    if (menu.classList.contains("open")) menu.querySelector("a").focus({ preventScroll: true });
  };
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("open")) {
      openMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener("click", (e) => {
    if (!toggle.contains(e.target) && menu.classList.contains("open")) openMenu(false);
    e.target.closest(".paper-menu[popover] a")?.closest(".paper-menu").hidePopover();
  });
  document.addEventListener("focusin", (e) => {
    if (!bar.contains(e.target) && menu.classList.contains("open")) openMenu(false);
  });
  matchMedia("(min-width:1024px)").addEventListener("change", (event) => {
    if (event.matches) openMenu(false);
  });
  $("#top").onclick = goTop;
  $(".skip").onclick = (e) => {
    e.preventDefault();
    $("#main").focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
  window.addEventListener("scroll", updateBar, { passive: true });
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) openMenu(false);
  });
  if (typeof startPreview === "function") startPreview(bindPage);
  else bindPage();
})();

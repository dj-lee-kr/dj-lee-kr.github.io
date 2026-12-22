// Hash navigation is only needed when opening the standalone preview from disk.
function startPreview(bindPage) {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const home = $("#home");
  const inside = $("#inside");
  const contact = $("#contact");
  const views = portfolioViews(portfolio, "showPopover" in HTMLElement.prototype);
  const { cv } = portfolio;
  $("#email-address").textContent = cv.email;
  $("#contact-school").textContent = cv.sections.Education[0].institution;
  $("#contact-location").textContent = cv.location;
  $("#bio").innerHTML = portfolio.intro;
  $("#latest").innerHTML = views.latest;
  $("#recent").innerHTML = views.recent;
  $("#recent").insertAdjacentHTML("afterend", views.note);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#/"]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.hash === location.hash) {
      e.preventDefault();
      render();
    } else history.replaceState({ portfolioScroll: scrollY }, "");
  });
  let current = "";
  function render(event) {
    if ("hidePopover" in HTMLElement.prototype) $(".paper-menu:popover-open")?.hidePopover();
    const [, type, key] = location.hash.split("/");
    const anchor = location.hash.split("#")[2];
    const page = Object.hasOwn(views.names, type) ? type : "home";
    const item = Array.isArray(portfolio[page]) && portfolio[page].find((row) => row.slug === key);
    const same = current === page;
    current = page;
    home.hidden = page !== "home";
    contact.hidden = page !== "contact";
    inside.hidden = !home.hidden || !contact.hidden;
    if (!same || page !== "cv") inside.innerHTML = inside.hidden ? "" : views.page(page, item);
    bindPage();
    for (const a of document.querySelectorAll("#menu a, .tools a")) {
      if (a.hash === "#/" + (page === "home" ? "about" : page) + "/") a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    document.title = home.hidden ? (item?.title || views.names[page]) + " · " + cv.name : cv.name;
    const target = type === "about" ? $("#about") : anchor && document.getElementById(anchor);
    if (event && Number.isFinite(history.state?.portfolioScroll)) {
      window.scrollTo(0, history.state.portfolioScroll);
      $("#main").focus({ preventScroll: true });
    } else if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      target.scrollIntoView({ behavior: !reduced.matches && same ? "smooth" : "instant" });
    } else {
      window.scrollTo(0, 0);
      if (location.hash) $("#main").focus({ preventScroll: true });
    }
  }
  window.addEventListener("hashchange", render);
  history.scrollRestoration = "manual";
  render();
}

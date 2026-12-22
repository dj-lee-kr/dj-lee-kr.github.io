// Shared by the standalone preview and the static Pages export.
function portfolioViews(portfolio, popovers) {
  "use strict";
  const { news, publications, projects, cv, web } = portfolio;
  const ip = cv.sections["Intellectual Property"];
  const icons = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const href = (path) => (path.startsWith("/assets/") ? "../.." + path : path.startsWith("/") ? "#" + path : path);
  const route = (item) => href(item.permalink);
  const date = (value) => new Date(value.slice(0, 10) + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  const slug = (name) => name.toLowerCase().replace(/ and /g, "-and-").replace(/ /g, "-");
  const map = (records, render) => records.map(render).join("");
  function action(text, path) {
    const external = /^(https?:)|\.pdf$/i.test(path);
    const attrs = external ? 'target="_blank" rel="noopener" title="Open in a new tab"' : "";
    return `<a class="pill small" href="${href(path)}" ${attrs}>${text} ${icons(external ? "external" : "forward")}</a>`;
  }
  const links = (obj = {}) => map(Object.entries(obj), ([text, path]) => action(text, path));
  const facts = (obj = {}) => `<dl class="facts">${map(Object.entries(obj), ([label, text]) => `<div><dt>${label}</dt><dd>${text}</dd></div>`)}</dl>`;
  const newsDate = (item) => `<time class="meta" datetime="${item.date}">${date(item.date)}</time>`;
  const newsCards = {
    "2026-ai-seoul-tech": { image: "arcs", keyword: "AI Seoul Tech", blurb: "I received support to run compressed LLMs on FPGAs." },
    "2025-nrf-research-grant": { image: "planes", keyword: "NRF Research Grant", blurb: "The NRF funded my work on multiplier-free AI hardware." },
    "2025-pyit-selection": { image: "layers", keyword: "SeoulTech PYIT", blurb: "Our team was selected to speed up MoE inference." },
    "2025-ms-admission-idsl": { image: "news-coil", keyword: "Master’s at IDSL", blurb: "I began my master’s at SeoulTech with Prof. Hyun Kim." },
    "2025-kcs-outstanding-poster-award": { image: "news-fan", keyword: "KCS 2025 Poster", blurb: "I won a poster award for 4‑bit object detection." },
    "2024-ai-semiconductor-competition-award": {
      image: "news-orbs",
      keyword: "AI Semiconductor",
      blurb: "Our deepfake detector won the Excellence Award.",
    },
  };
  function newsCover(item) {
    const { image = "arcs", keyword = item.title } = newsCards[item.slug] || {};
    return `<div class="cover"><img src="media/${image}.png" loading="lazy" alt="">
        <div class="cover-caption"><span>${item.tag}</span><h3 class="keyword">${keyword}</h3></div>
      </div>`;
  }
  function story(item) {
    return `<a class="news-card" href="${route(item)}">${newsCover(item)}${newsDate(item)}
      <p>${newsCards[item.slug]?.blurb || item.summary}</p><span class="icon-link">Read more ${icons("forward")}</span></a>`;
  }
  const hasCredit = (item) => item.authors.includes("<sup>*");
  const credit = (item) => (hasCredit(item) ? `<small>* ${item.contribution || "Equal contribution"}</small>` : "");
  const creditNote = (items) => (items.some(hasCredit) ? '<p class="meta">* indicates equal contribution.</p>' : "");
  function paperLinks(item, scope) {
    if (!Object.keys(item.resources || {}).length) return "";
    const resources = links(item.resources);
    const label = `More resources for ${item.title.replaceAll('"', "&quot;")}`;
    if (!popovers) {
      return `<details class="actions"><summary class="pill small more" aria-label="${label}">More ${icons("chevron")}</summary><div class="paper-menu">${resources}</div></details>`;
    }
    const id = `resources-${scope}-${item.slug}`;
    return `<div class="actions">
      <button class="pill small more" type="button" popovertarget="${id}" aria-label="${label}">More ${icons("chevron")}</button>
      <div class="paper-menu" id="${id}" popover>${resources}</div>
    </div>`;
  }
  function paper(item, scope) {
    return `<article class="paper"><span class="tag">${item.tag} · ${item.year}</span>
      <div class="paper-info"><h3 lang="${item.language || "en"}"><a href="${route(item)}">${item.title}</a></h3>
      <p class="authors">${item.authors}</p><p class="venue">${item.venue}</p></div>
      ${paperLinks(item, scope)}</article>`;
  }
  function project(item, i) {
    return `<a href="${route(item)}" class="project"><div class="tag">0${i + 1}<br>${item.role || ""}</div>
      <div><h2 lang="ko">${item.title_ko}</h2><p>${item.title_en}</p>
      ${facts({ Program: item.program, "Funding agency": item.funding_agency })}<p>${item.period}</p></div>${icons("forward")}</a>`;
  }
  function property(item) {
    const patent = item.kind.startsWith("Patent");
    const [filing, ...credits] = item.highlights;
    const [number, office] = filing.split(" · ");
    const details = Object.fromEntries(credits.map((line) => line.split(" — ")));
    const motif = Array.from({ length: 24 }, (_, i) =>
      patent
        ? `<ellipse rx="92" ry="49" transform="rotate(${i * 5})"/>`
        : `<rect x="-65" y="-65" width="130" height="130" rx="28" transform="rotate(${i * 3}) scale(${1 - i * 0.03})"/>`
    ).join("");
    return `<article id="${slug(item.kind)}" class="ip ${patent ? "patent" : "software"}">
      <div class="filing">
        <svg aria-hidden="true" viewBox="-95 -95 190 190">${motif}</svg>
        <span>${item.kind}</span><p>${number}</p>
      </div>
      <h2>${item.name}</h2><p lang="ko">${item.summary}</p>
      ${facts({
        [patent ? "Filed" : "Registered"]: item.date,
        [patent ? "Jurisdiction" : "Registry"]: office.replace(/^[^,]+, /, ""),
        ...details,
      })}</article>`;
  }
  function figure(f, i, language) {
    const ko = language === "ko";
    const width = f.display_width ? ` style="--figure-width:${f.display_width}px"` : "";
    let content;
    if (f.image) {
      const image = "../../assets/img/research/" + f.image;
      const img = `<img width="${f.width}" height="${f.height}" src="${image}" alt="${f.alt}">`;
      content = f.link
        ? `<a href="${href(f.link)}" target="_blank" rel="noopener" title="Open in a new tab">${img}</a>`
        : `<button class="zoom" aria-label="${ko ? "그림 확대" : "Enlarge figure"}" popovertarget="figure-${i}">${img}${icons("magnify")}</button>
        <div class="enlarged" popover id="figure-${i}"><button popovertarget="figure-${i}" aria-label="${ko ? "닫기" : "Close"}">${img}${icons("close")}</button></div>`;
    } else {
      content = `<div class="chart"><h3>${f.title}</h3>${map(
        f.rows,
        (r) => `<div class="${r.highlight ? "highlight" : ""}"><span>${r.name}</span><b>${r.value}${f.unit}</b>
        <div><i style="width:${(100 * r.value) / f.max}%"></i></div></div>`
      )}</div>`;
    }
    return `<figure${width}>${content}<figcaption><span>${ko ? "그림" : "Figure"} ${i + 1}.</span> ${f.caption}</figcaption></figure>`;
  }
  const names = {
    contact: "Contact",
    cv: "Curriculum vitae",
    news: "News",
    projects: "Projects",
    publications: "Publications",
    "intellectual-property": "Intellectual property",
  };
  function detail(type, item) {
    const isProject = type === "projects";
    const isPaper = type === "publications";
    const summary =
      isPaper && item.summary
        ? `<section class="paper-summary prose"><h2>${item.language === "ko" ? "연구 요약" : "Summary"}</h2><p>${item.summary}</p></section>`
        : "";
    const prose = `<div class="prose" lang="${item.language || "en"}">${item.overview || ""}${item.story}</div>`;
    const figures = map(item.figures || [], (f, i) => figure(f, i, item.language));
    const back = `<a class="icon-link back" href="#/${type}/">${icons("forward")} ${names[type]}</a>`;
    const title = `<h1 lang="${isProject ? "ko" : item.language || "en"}">${item.title_ko || item.title}</h1>`;
    const header = isPaper
      ? `<div class="paper-trail">${back}<span class="meta">${item.tag} · ${item.year}</span>${item.presentation ? `<span class="presentation">${item.presentation}</span>` : ""}</div>${title}`
      : isProject
        ? `${back}<div class="meta">${item.role || ""}</div>${title}`
        : `${back}<header class="news-head"><div class="meta"><span>${item.tag}</span>${newsDate(item)}</div>${title}</header>`;
    return `<article class="detail${isPaper ? " publication-detail" : type === "news" ? " news-detail" : ""}">
      ${header}
      ${
        item.authors
          ? `<div class="byline"><p>${item.authors}</p><p>${item.venue}</p>${credit(item)}</div>
        <div class="actions">${links(item.resources)}</div>`
          : ""
      }
      ${isProject ? `<p class="subtitle">${item.title_en}</p>${facts({ Program: item.program, "Funding agency": item.funding_agency, "Project period": item.period })}` : ""}
      ${isPaper ? `<div class="paper-body" lang="${item.language || "en"}">${summary}${prose}${figures}</div>` : prose + figures}
      ${item.facts ? facts(item.facts) : ""}
      <div class="actions end"><a class="pill small back" href="#/${type}/">${icons("forward")} Back to ${names[type]}</a>${links(item.related)}</div>
      </article>`;
  }
  const pdf = "../../assets/rendercv/rendercv_output/Dongjun_Lee_CV.pdf";
  const cvDate = (d) =>
    !d ? "" : /^\d{4}-\d\d$/.test(d) ? new Date(d + "-01T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" }) : String(d);
  const record = (
    item
  ) => `<div class="record"><div class="meta">${item.start_date ? cvDate(item.start_date) + " – " + cvDate(item.end_date) : cvDate(item.date)}</div>
    <div><h3>${item.name || item.company || item.institution || item.label}</h3>
     ${item.position || item.degree ? `<p>${item.position || item.degree + " in " + item.area} · ${item.location}</p>` : item.location ? `<p>${item.location}</p>` : ""}
     ${item.summary || item.details ? `<p>${item.summary || item.details}</p>` : ""}
     ${map(item.highlights || [], (t) => `<p>${t}</p>`)}</div></div>`;
  function resume() {
    const entries = Object.entries(cv.sections).filter(
      ([title]) => !title.includes("Publications") && !["Intellectual Property", "Summary"].includes(title)
    );
    const groups = [
      ["Journal", publications.filter((p) => ["NN", "JRTIP"].includes(p.tag))],
      ["Conference", publications.filter((p) => !["NN", "JRTIP"].includes(p.tag))],
      ["Patent", ip.slice(0, 1)],
      ["SW IP", ip.slice(1)],
    ];
    function cvLink(item) {
      const id = item.slug || slug(item.kind);
      return `<a href="${item.slug ? route(item) : "#/intellectual-property/#" + id}"><span>${item.title || item.name}<small>${web.topics[id].join(" · ")}</small></span>${icons("forward")}</a>`;
    }
    return `<div class="resume"><aside id="cv-guide">
      <div class="cv-portrait"><img src="../../assets/img/${portfolio.profile}" alt="${cv.name}" width="1728" height="2304"></div>
      <button id="cv-toggle" class="pill small" aria-expanded="false" aria-controls="cv-sections">CV sections ${icons("down")}</button>
      <nav id="cv-sections" aria-label="CV sections">
      <a href="#/cv/">Summary</a><a href="#/cv/#publications-ip">Publications &amp; IP</a>
      ${map(entries, ([title]) => `<a href="#/cv/#${slug(title)}">${title}</a>`)}</nav></aside>
      <div class="cv-text"><p class="welcome">Hi, I’m</p><h1>${cv.name} <span lang="ko">이동준</span></h1>
      <p class="subtitle">${cv.headline} at <a href="https://www.seoultech.ac.kr/">SeoulTech</a></p>
      <p>At <a class="inline" href="https://idsl.seoultech.ac.kr/">IDSL</a>, I study how to run large language models with less memory and computation. I work on everything from quantizing model weights to designing the circuits that use them.</p>
      <div class="actions">${action("View CV (PDF)", pdf)}<a href="mailto:${cv.email}">${cv.email}</a></div>
      <section id="publications-ip"><h2>Publications &amp; IP</h2>
      ${map(groups, ([title, list]) => `<details><summary>${title} · ${list.length}</summary>${map(list, cvLink)}</details>`)}</section>
      ${map(
        entries,
        ([title, items]) => `<section id="${slug(title)}"><h2>${title}</h2>
      ${
        title === "Research Interests"
          ? map(
              Object.values(web.interests),
              (interest) => `<details><summary>${interest.title}</summary>
      ${map(interest.papers, (k) => cvLink(publications.find((p) => p.slug === k)))}</details>`
            )
          : map(items, record)
      }
      ${title === "Technical Skills" ? map(Object.entries(web.tools), ([title, tools]) => `<details><summary>${title} tools</summary>${map(Object.values(tools), ([tool, hint]) => `<p>${tool} · ${hint}</p>`)}</details>`) : ""}
      </section>`
      )}</div></div>`;
  }
  function listing(type) {
    const lists = {
      news: () => map(news, story),
      projects: () => map(projects, project),
      publications: () => map(publications, (item) => paper(item, "all")),
      "intellectual-property": () => map(ip, property),
    };
    const note = type === "publications" ? creditNote(publications) : "";
    const layout = { news: "stories", "intellectual-property": "ip-grid" }[type] || "records";
    return `<h1>${names[type]}</h1>${note}<div class="${layout}">${lists[type]()}</div>`;
  }
  const recent = publications.slice(0, 3);
  return {
    names,
    latest: map(news.slice(0, 3), story),
    recent: map(recent, (item) => paper(item, "home")),
    note: creditNote(recent),
    page: (type, item) => (item ? detail(type, item) : type === "cv" ? resume() : listing(type)),
  };
}

function startSite() {
  "use strict";
  const $ = (selector) => document.querySelector(selector);
  const published = document.documentElement.hasAttribute("data-published");
  const home = $("#home"),
    inside = $("#inside"),
    contact = $("#contact"),
    bar = $(".mast"),
    menu = $("#menu"),
    toggle = $("#menu-button");
  const views = published ? null : portfolioViews(portfolio, "showPopover" in HTMLElement.prototype);
  if (views) {
    $("#bio").innerHTML = portfolio.intro;
    $("#latest").innerHTML = views.latest;
    $("#recent").innerHTML = views.recent;
    $("#recent").insertAdjacentHTML("afterend", views.note);
  }
  // Keep each list aligned after a font swap, a line wrap or a change of viewport.
  // Observe the natural text boxes, not the grid tracks that receive the shared sizes.
  function alignPapers(list) {
    for (const [selector, variable] of [
      [".paper h3", "--title-space"],
      [".paper .authors", "--author-space"],
    ]) {
      const height = Math.max(0, ...Array.from(list.querySelectorAll(selector), (el) => el.getBoundingClientRect().height));
      if (height) list.style.setProperty(variable, height + "px");
    }
  }
  const paperSizes = new ResizeObserver((entries) => {
    for (const list of new Set(entries.map((entry) => entry.target.closest(".records")))) {
      if (list?.isConnected) alignPapers(list);
    }
  });
  function bindPage() {
    paperSizes.disconnect();
    const papers = document.querySelector("#main > :not([hidden]) .records:has(.paper)");
    if (papers) {
      alignPapers(papers);
      papers.querySelectorAll(".paper h3, .paper .authors").forEach((el) => paperSizes.observe(el));
    }
    const button = $("#cv-toggle");
    if (button) {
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
    const link = e.target.closest('a[href^="#/"]');
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (link.hash === location.hash) {
      e.preventDefault();
      render();
    } else history.replaceState({ portfolioScroll: scrollY }, "");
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
  let current = "";
  function render(event) {
    if ("hidePopover" in HTMLElement.prototype) $(".paper-menu:popover-open")?.hidePopover();
    const [, type, key] = location.hash.split("/");
    const anchor = location.hash.split("#")[2];
    const page = Object.hasOwn(views.names, type) ? type : "home";
    const item = Array.isArray(portfolio[page]) && portfolio[page].find((row) => row.slug === key);
    const same = current === page;
    current = page;
    openMenu(false);
    home.hidden = page !== "home";
    contact.hidden = page !== "contact";
    inside.hidden = !home.hidden || !contact.hidden;
    if (!(same && page === "cv")) {
      inside.innerHTML = inside.hidden ? "" : views.page(page, item);
      bindPage();
    }
    if (page === "cv") $("#cv-toggle").setAttribute("aria-expanded", "false");
    for (const a of bar.querySelectorAll("#menu a, .tools a")) {
      if (a.hash === "#/" + (page === "home" ? "about" : page) + "/") a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    }
    document.title = home.hidden ? (item?.title || views.names[page]) + " · Dongjun Lee" : "Dongjun Lee";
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
    updateBar();
  }
  window.addEventListener("scroll", updateBar, { passive: true });
  if (published) {
    bindPage();
    updateBar();
    window.addEventListener("pageshow", (event) => {
      if (event.persisted) openMenu(false);
    });
    return;
  }
  window.addEventListener("hashchange", render);
  history.scrollRestoration = "manual";
  render();
}

if (typeof module !== "undefined" && module.exports) module.exports = portfolioViews;
else startSite();

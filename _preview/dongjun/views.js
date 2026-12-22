// Shared by the standalone preview and the static Pages export.
function portfolioViews(portfolio, popovers) {
  "use strict";
  const { news, publications, projects, cv, web } = portfolio;
  const icons = (id) => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;
  const href = (path) => (path.startsWith("/assets/") ? "../.." + path : path.startsWith("/") ? "#" + path : path);
  const route = (item) => href(item.permalink);
  const date = (value) => new Date(value.slice(0, 10) + "T00:00:00").toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
  const slug = (name) => name.toLowerCase().replaceAll(" ", "-");
  const ip = cv.sections["Intellectual Property"].map((item, i, items) => {
    const kind = slug(item.kind);
    // Keep existing category anchors stable when a second filing of the same kind is added.
    const id = items.findIndex((entry) => entry.kind === item.kind) === i ? kind : kind + "-" + slug(item.highlights[0].split(" · ")[0]);
    return { ...item, id, category: item.kind.startsWith("Patent") ? "patent" : "software" };
  });
  const map = (records, render) => records.map(render).join("");
  function action(text, path) {
    const external = /^(https?:)|\.pdf$/i.test(path);
    const attrs = external ? 'target="_blank" rel="noopener" title="Open in a new tab"' : "";
    return `<a class="pill small" href="${href(path)}" ${attrs}>${text} ${icons(external ? "external" : "forward")}</a>`;
  }
  const links = (obj = {}) => map(Object.entries(obj), ([text, path]) => action(text, path));
  const facts = (obj = {}) => `<dl class="facts">${map(Object.entries(obj), ([label, text]) => `<div><dt>${label}</dt><dd>${text}</dd></div>`)}</dl>`;
  const newsDate = (item) => `<time class="meta" datetime="${item.date}">${date(item.date)}</time>`;
  function story(item) {
    const { image = "arcs", keyword = item.title, blurb = item.summary } = item.card || {};
    return `<a class="news-card" href="${route(item)}">
      <div class="cover"><img src="media/${image}.png" loading="lazy" alt="">
        <div class="cover-caption"><span>${item.tag}</span><h3 class="keyword">${keyword}</h3></div>
      </div>${newsDate(item)}
      <p>${blurb}</p><span class="icon-link">Read more ${icons("forward")}</span></a>`;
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
  function projectFacts(item, includePeriod = false) {
    const details = { Program: item.program, "Funding agency": item.funding_agency };
    if (includePeriod) details["Project period"] = item.period;
    return facts(details);
  }
  function project(item, i) {
    return `<a href="${route(item)}" class="project"><div class="tag">0${i + 1}<br>${item.role || ""}</div>
      <div><h2 lang="ko">${item.title_ko}</h2><p>${item.title_en}</p>
      ${projectFacts(item)}<p>${item.period}</p></div>${icons("forward")}</a>`;
  }
  function property(item) {
    const patent = item.category === "patent";
    const [filing, ...credits] = item.highlights;
    const [number, office = ""] = filing.split(" · ");
    const details = Object.fromEntries(credits.map((line) => line.split(" — ")));
    const motif = Array.from({ length: 24 }, (_, i) =>
      patent
        ? `<ellipse rx="92" ry="49" transform="rotate(${i * 5})"/>`
        : `<rect x="-65" y="-65" width="130" height="130" rx="28" transform="rotate(${i * 3}) scale(${1 - i * 0.03})"/>`
    ).join("");
    return `<article id="${item.id}" class="ip ${item.category}">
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
    const back = `<a class="icon-link back" href="#/${type}/">${icons("forward")} ${names[type]}</a>`;
    const lang = item.language || "en";
    const title = `<h1 lang="${type === "projects" ? "ko" : lang}">${item.title_ko || item.title}</h1>`;
    const content =
      `<div class="prose" lang="${lang}">${item.overview || ""}${item.story}</div>` + map(item.figures || [], (f, i) => figure(f, i, lang));
    const end = `${item.facts ? facts(item.facts) : ""}
      <div class="actions end"><a class="pill small back" href="#/${type}/">${icons("forward")} Back to ${names[type]}</a>${links(item.related)}</div>`;

    if (type === "news") {
      return `<article class="detail news-detail">
        ${back}<header class="news-head"><div class="meta"><span>${item.tag}</span>${newsDate(item)}</div>${title}</header>
        ${content}${end}</article>`;
    }
    if (type === "projects") {
      return `<article class="detail">
        ${back}<div class="meta">${item.role || ""}</div>${title}
        <p class="subtitle">${item.title_en}</p>${projectFacts(item, true)}
        ${content}${end}</article>`;
    }
    const presentation = item.presentation ? `<span class="presentation">${item.presentation}</span>` : "";
    const summary = item.summary
      ? `<section class="paper-summary prose"><h2>${lang === "ko" ? "연구 요약" : "Summary"}</h2><p>${item.summary}</p></section>`
      : "";
    return `<article class="detail publication-detail">
      <div class="paper-trail">${back}<span class="meta">${item.tag} · ${item.year}</span>${presentation}</div>${title}
      <div class="byline"><p>${item.authors}</p><p>${item.venue}</p>${credit(item)}</div>
      <div class="actions">${links(item.resources)}</div>
      <div class="paper-body" lang="${lang}">${summary}${content}</div>${end}</article>`;
  }

  const pdf = "../../assets/rendercv/rendercv_output/Dongjun_Lee_CV.pdf";
  const cvDate = (d) =>
    !d ? "" : /^\d{4}-\d\d$/.test(d) ? new Date(d + "-01T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" }) : String(d);
  function record(item) {
    const date = item.start_date ? cvDate(item.start_date) + " – " + cvDate(item.end_date) : cvDate(item.date);
    const title = item.name || item.company || item.institution || item.label;
    const role = item.position || (item.degree && item.degree + " in " + item.area);
    const location = [role, item.location].filter(Boolean).join(" · ");
    const lines = [location, item.summary || item.details, ...(item.highlights || [])].filter(Boolean);
    return `<div class="record"><div class="meta">${date}</div>
      <div><h3>${title}</h3>${map(lines, (text) => `<p>${text}</p>`)}</div></div>`;
  }
  function resume() {
    const entries = Object.entries(cv.sections).filter(
      ([title]) => !title.includes("Publications") && !["Intellectual Property", "Summary"].includes(title)
    );
    const works = [...publications, ...ip];
    const groups = Object.entries(web.categories).map(([category, title]) => [title, works.filter((work) => work.category === category)]);
    function cvLink(item) {
      const target = item.slug ? route(item) : "#/intellectual-property/#" + item.id;
      const topics = web.topics[item.slug || item.id];
      const hint = topics?.length ? `<small>${topics.join(" · ")}</small>` : "";
      return `<a href="${target}"><span>${item.title || item.name}${hint}</span>${icons("forward")}</a>`;
    }
    const paperBySlug = new Map(publications.map((paper) => [paper.slug, paper]));
    function section([title, items]) {
      let content;
      if (title === "Research Interests") {
        content = map(Object.values(web.interests), (interest) => {
          const papers = interest.papers.map((key) => paperBySlug.get(key)).filter(Boolean);
          return `<details><summary>${interest.title}</summary>${map(papers, cvLink)}</details>`;
        });
      } else {
        content = map(items, record);
      }
      if (title === "Technical Skills") {
        content += map(
          Object.entries(web.tools),
          ([name, tools]) =>
            `<details><summary>${name} tools</summary>${map(Object.values(tools), ([tool, hint]) => `<p>${tool} · ${hint}</p>`)}</details>`
        );
      }
      return `<section id="${slug(title)}"><h2>${title}</h2>${content}</section>`;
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
      ${map(entries, section)}</div></div>`;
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

if (typeof module !== "undefined" && module.exports) module.exports = portfolioViews;

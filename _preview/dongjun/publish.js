// Render just the portfolio routes into the existing Jekyll output. The local
// preview uses the same templates with hash navigation for offline viewing.
const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");
const portfolioViews = require("./views.js");
const site = path.resolve("_site");
const portfolio = JSON.parse(execFileSync("python", [path.join(__dirname, "snapshot.py"), "--json"], { encoding: "utf8" }));
const views = portfolioViews(portfolio, true);
const { cv } = portfolio;
const base = cv.website.replace(/\/$/, "");
const prefix = "/assets/portfolio/";
const version = process.env.GITHUB_SHA ? "?v=" + process.env.GITHUB_SHA.slice(0, 12) : "";
const template = fs.readFileSync(path.join(__dirname, "index.html"), "utf8");
const [head, home, , contact, tail] = template.split(/<!-- (?:home|inside|contact|end) -->/);
if (!tail || !fs.existsSync(path.join(site, "index.html"))) throw new Error("Expected the portfolio template and a built Jekyll site");

const assets = path.join(site, prefix);
fs.mkdirSync(path.join(assets, "media"), { recursive: true });
for (const file of ["site.js", "field.js", "contact.js", "tokens.css", "style.css"]) {
  fs.copyFileSync(path.join(__dirname, file), path.join(assets, file));
}
const covers = portfolio.news.map((item) => (item.card?.image || "arcs") + ".png");
for (const image of new Set(["field-wide.jpg", "field-narrow.jpg", ...covers])) {
  if (!/^[a-z0-9-]+\.(png|jpg)$/.test(image)) throw new Error("Invalid media filename " + image);
  fs.copyFileSync(path.join(__dirname, "media", image), path.join(assets, "media", image));
}

const escape = (value) => value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const pages = new Map();
function writePage(route, section, title, description, body) {
  if (!/^\/(?:[a-z0-9-]+\/)*$/.test(route) || pages.has(route)) throw new Error("Invalid or duplicate route " + route);
  const canonical = base + route;
  const active = section === "home" ? "#/about/" : `#/${section}/`;
  const metadata = `<title>${escape(title)}</title>
    <link rel="canonical" href="${canonical}" />
    <meta name="author" content="${escape(cv.name)}" />
    <meta name="description" content="${escape(description)}" />
    <meta property="og:title" content="${escape(title)}" />
    <meta property="og:description" content="${escape(description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${base}/assets/img/${portfolio.profile}" />
    <meta http-equiv="Content-Security-Policy" content="default-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self' https://api.web3forms.com; form-action https://api.web3forms.com; object-src 'none'; base-uri 'none'"/>`;
  const scripts = ["site.js"];
  if (section === "home") scripts.push("field.js");
  if (section === "contact") scripts.push("contact.js");
  const header = head
    .replace("mast on-cover", section === "home" ? "mast on-cover" : "mast")
    .replace('<html lang="en">', '<html lang="en" data-published>')
    .replace(/<meta name="robots"[^>]*>\s*<title>.*?<\/title>/, () => metadata)
    .replace(/\s*<script defer src="[^"]+"><\/script>/g, "")
    .replace("</head>", scripts.map((name) => `<script defer src="${prefix}${name}${version}"></script>`).join("\n") + "</head>")
    .replace(/href="(tokens|style)\.css"/g, `href="${prefix}$1.css${version}"`)
    .replace(`href="${active}"`, `href="${active}" aria-current="page"`);
  const html = (header + body + tail)
    .replaceAll('href="#/about/"', 'href="/#about"')
    .replaceAll('href="#/', 'href="/')
    .replaceAll("../../assets/", "/assets/")
    .replaceAll('src="media/', `src="${prefix}media/`);
  if (
    /127\.0\.0\.1|noindex|href="#\/|\{\{|src="(?:content|views|preview)\.js"/.test(html) ||
    !html.includes('rel="canonical"') ||
    !html.includes('aria-current="page"')
  ) {
    throw new Error("Incomplete public page " + route);
  }
  const dir = path.join(site, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
  pages.set(route, html);
}

writePage(
  "/",
  "home",
  cv.name,
  portfolio.subtitle,
  home
    .replace('<div id="bio" class="prose"></div>', () => `<div id="bio" class="prose">${portfolio.intro}</div>`)
    .replace('<div class="stories" id="latest"></div>', () => `<div class="stories" id="latest">${views.latest}</div>`)
    .replace('<div id="recent" class="records"></div>', () => `<div id="recent" class="records">${views.recent}</div>${views.note}`)
);

const descriptions = {
  cv: portfolio.subtitle,
  news: "Research news, awards and academic milestones from Dongjun Lee.",
  projects: "Dongjun Lee’s research projects in model compression, AI accelerators and edge computing.",
  publications: "Research papers by Dongjun Lee, with summaries, PDFs, posters and slides.",
  "intellectual-property": "Patent applications and software copyright registrations for research on efficient AI systems.",
  contact: "Contact Dongjun Lee at SeoulTech about research and collaboration.",
};
for (const [section, name] of Object.entries(views.names)) {
  for (const item of [null, ...(Array.isArray(portfolio[section]) ? portfolio[section] : [])]) {
    const route = item?.permalink || `/${section}/`;
    const body =
      section === "contact"
        ? contact
            .replace('aria-labelledby="contact-title" hidden', 'aria-labelledby="contact-title"')
            .replace(/<small id="file-hint"[\s\S]*?<\/small\s*>/, "")
            .replace('id="email-address">', `id="email-address">${escape(cv.email)}`)
            .replace('id="contact-school">', `id="contact-school">${escape(cv.sections.Education[0].institution)}`)
            .replace('id="contact-location">', `id="contact-location">${escape(cv.location)}`)
        : `<div id="inside" class="wrap inner">${views.page(section, item)}</div>`;
    writePage(route, section, (item?.title || name) + " · " + cv.name, item?.summary || item?.title_en || descriptions[section], body);
  }
}
for (const [route, html] of pages) {
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"#?]*)/g)) {
    if (url.startsWith("/assets/") ? !fs.existsSync(path.join(site, url)) : !pages.has(url)) throw new Error(`Missing link on ${route}: ${url}`);
  }
}
console.log(`Rendered ${pages.size} portfolio pages with direct links.`);

// Run from the repository root with node --test test/portfolio.test.js.
const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const test = require("node:test");
const portfolioViews = require("../_preview/dongjun/views.js");

const data = JSON.parse(execFileSync("python", ["_preview/dongjun/snapshot.py", "--json"], { encoding: "utf8" }));
const views = portfolioViews(data, true);

test("news previews and detail pages use the same source", () => {
  const list = views.page("news");
  for (const item of data.news) {
    assert.ok(list.includes(item.card?.keyword || item.title));
    assert.ok(list.includes(item.card?.blurb || item.summary));
    const detail = views.page("news", item);
    assert.ok(detail.includes(item.story));
    assert.doesNotMatch(detail, /class="cover"/);
  }
});

test("the presentation label and direct resources belong on the paper detail page", () => {
  const list = views.page("publications");
  assert.doesNotMatch(views.recent + list, /oral presentation/i);
  assert.match(list, /class="paper-menu"/);
  const iceic = data.publications.find((paper) => paper.slug === "lee2026moedeployment");
  const detail = views.page("publications", iceic);
  assert.match(detail, /class="presentation">Oral Presentation</);
  assert.doesNotMatch(detail, /class="paper-menu"/);
  for (const url of Object.values(iceic.resources)) assert.ok(detail.includes(url));
});

test("CV groups survive a new venue, missing optional keywords and reordered filings", () => {
  const copy = structuredClone(data);
  const journal = copy.publications.find((paper) => paper.category === "journal");
  journal.tag = "NEW";
  delete copy.web.topics[journal.slug];
  copy.cv.sections["Intellectual Property"].reverse();
  const cv = portfolioViews(copy, true).page("cv");
  const groups = new Map([...cv.matchAll(/<details><summary>([^<]+) · \d+<\/summary>(.*?)<\/details>/gs)].map(([, title, html]) => [title, html]));
  assert.ok(groups.get("Journal").includes(journal.permalink));
  assert.match(groups.get("Patent"), /#patent-application"/);
  assert.match(groups.get("SW IP"), /#software-copyright-registration"/);
});

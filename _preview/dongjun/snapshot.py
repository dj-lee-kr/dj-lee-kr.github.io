"""Refresh the local preview from the portfolio sources. Needs PyYAML and Markdown."""
import json
import re
import sys
from pathlib import Path

import markdown
import yaml

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]


def read(path):
    return (ROOT / path).read_text(encoding="utf-8")


def page(path):
    _, header, body = read(path).split("---", 2)
    return yaml.safe_load(header), body


def record(path):
    fields, body = page(path)
    fields["slug"] = fields["permalink"].strip("/").split("/")[-1]
    if fields["permalink"].startswith("/projects/"):
        fields["story"] = "\n".join(re.findall(r'<section class="project-detail-section">.*?</section>', body, re.S))
        assert fields["story"]
    else:
        for section, content in re.findall(r"{% capture (\w+) %}(.*?){% endcapture %}", body, re.S):
            fields[section] = markdown.markdown(content.strip())
    return fields


def listing(directory, order):
    return sorted((record(p) for p in (ROOT / directory).glob("*.md")), key=lambda item: item[order], reverse=True)


about, body = page("_pages/about.md")
intro = re.search(r'<div class="about-intro".*?>(.*?)</div>', body, re.S)[1]
bio = markdown.markdown(intro.strip()).replace('href="https://dj-lee-kr.github.io/publications/"', 'href="#/publications/"')
notes = json.loads((HERE / "publication-notes.json").read_text(encoding="utf-8"))
papers = []
for key, year in re.findall(r"@\w+\{(\w+),[^@]*?\byear\s*=\s*\{(\d+)\}", read("_bibliography/papers.bib")):
    paper = record(f"_pages/publication/{key}.md")
    if " · Oral presentation · " in paper["venue"]:
        paper["presentation"] = "Oral Presentation"
        paper["venue"] = paper["venue"].replace(" · Oral presentation · ", " · ")
    if key in notes:
        note = notes[key]
        paper["summary"] = note["summary"]
        paper["overview"] = f'<h2>{note["headline"]}</h2><p>{note["result"]}</p>'
        paper["story"] = f'<h3>{note["question"]}</h3><p>{note["method"]}</p>'
        paper["figures"][0].update(caption=note["caption"], display_width=note["width"])
    papers.append({**paper, "year": year})
assert len(papers) == len(list((ROOT / "_pages/publication").glob("*.md")))
content = {
    "intro": bio,
    "profile": about["profile"]["image"],
    "subtitle": about["subtitle"],
    "cv": yaml.safe_load(read("_data/cv.yml"))["cv"],
    "web": yaml.safe_load(read("_data/cv_web.yml")),
    "news": listing("_news", "date"),
    "projects": listing("_projects", "start_date"),
    "publications": papers,
}
data = json.dumps(content, ensure_ascii=False, default=str, indent=2)
if "--json" in sys.argv:
    sys.stdout.buffer.write(data.encode("utf-8"))
else:
    (HERE / "content.js").write_text(
        "// Local preview data. Refresh with snapshot.py.\nconst portfolio = " + data + ";\n",
        encoding="utf-8",
    )

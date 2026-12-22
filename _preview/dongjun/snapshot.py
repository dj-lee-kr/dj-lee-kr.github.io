"""Read the portfolio sources for both the static export and the offline preview."""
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
    else:
        for section, content in re.findall(r"{% capture (\w+) %}(.*?){% endcapture %}", body, re.S):
            fields[section] = markdown.markdown(content.strip())
    if not fields.get("story"):
        raise ValueError(f"{path}: missing detail content")
    return fields


def listing(directory, order):
    return sorted((record(p) for p in (ROOT / directory).glob("*.md")), key=lambda item: item[order], reverse=True)


def publications():
    notes = json.loads((HERE / "publication-notes.json").read_text(encoding="utf-8"))
    sources = {path.stem: path for path in (ROOT / "_pages/publication").glob("*.md")}
    # Keep the order in papers.bib. Venue abbreviations can change independently of entry type.
    entries = re.findall(r"^@(article|inproceedings)\s*\{([^,]+),(.*?)(?=^@|\Z)", read("_bibliography/papers.bib"), re.I | re.M | re.S)
    for kind, key, entry in entries:
        path = sources.pop(key, None)
        year = re.search(r'\byear\s*=\s*[{"]?(\d{4})', entry, re.I)
        if not path or not year:
            raise ValueError(f"{key}: duplicate citation or missing page/year")
        paper = record(path)
        paper["year"] = year[1]
        paper["category"] = "journal" if kind.lower() == "article" else "conference"
        if key in notes:
            note = notes[key]
            paper["summary"] = note["summary"]
            paper["overview"] = f'<h2>{note["headline"]}</h2><p>{note["result"]}</p>'
            paper["story"] = f'<h3>{note["question"]}</h3><p>{note["method"]}</p>'
            if paper.get("figures"):
                paper["figures"][0].update(caption=note["caption"], display_width=note["width"])
        yield paper
    if sources:
        raise ValueError(f"Missing bibliography entries for {', '.join(sources)}")


about, body = page("_pages/about.md")
intro = re.search(r'<div class="about-intro".*?>(.*?)</div>', body, re.S)[1]
bio = markdown.markdown(intro.strip()).replace('href="https://dj-lee-kr.github.io/publications/"', 'href="#/publications/"')
content = {
    "intro": bio,
    "profile": about["profile"]["image"],
    "subtitle": about["subtitle"],
    "cv": yaml.safe_load(read("_data/cv.yml"))["cv"],
    "web": yaml.safe_load(read("_data/cv_web.yml")),
    "news": listing("_news", "date"),
    "projects": listing("_projects", "start_date"),
    "publications": list(publications()),
}
data = json.dumps(content, ensure_ascii=False, default=str, indent=2)
if "--json" in sys.argv:
    sys.stdout.buffer.write(data.encode("utf-8"))
else:
    (HERE / "content.js").write_text(
        "// Local preview data. Refresh with snapshot.py.\nconst portfolio = " + data + ";\n",
        encoding="utf-8",
    )

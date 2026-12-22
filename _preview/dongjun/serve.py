"""Serve the standalone zip or the in-repository preview on this computer only."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit

HERE = Path(__file__).resolve().parent
PORT = 8765
ASSETS = HERE / "assets" if (HERE / "assets").is_dir() else HERE.parents[1] / "assets"
FILES = {name: HERE / name for name in (
    "index.html", "views.js", "preview.js", "site.js", "field.js", "contact.js", "content.js", "style.css", "tokens.css"
)}
for folder, prefix, patterns in [
    (HERE, "", ["media/field-*.jpg", "media/arcs.png", "media/planes.png", "media/layers.png", "media/news-*.png"]),
    (ASSETS, "assets/", [
        "fonts/pretendard/*.woff2", "img/logo_djlee*.png", "img/dongjun_profile_nobg.png",
        "img/research/*", "rendercv/rendercv_output/Dongjun_Lee_CV.pdf", "pdf/publications/*.pdf",
    ]),
]:
    for pattern in patterns:
        for path in folder.glob(pattern):
            if path.is_file():
                FILES[prefix + path.relative_to(folder).as_posix()] = path


class Preview(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        name = unquote(urlsplit(path).path).lstrip("/") or "index.html"
        return str(FILES.get(name, HERE / ".missing"))


if __name__ == "__main__":
    with ThreadingHTTPServer(("127.0.0.1", PORT), Preview) as server:
        print(f"Preview  http://127.0.0.1:{PORT}/", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass

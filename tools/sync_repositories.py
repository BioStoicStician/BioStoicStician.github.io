"""Regenerate the repository blocks in index.html from data/repositories.json.

data/repositories.json is the single source of truth for the curated repository
portfolio. This script writes three derived blocks into index.html so the data
stays reachable without running JavaScript:

1. an inline JSON copy the dashboard reads at startup (no network round-trip),
2. a schema.org JSON-LD ItemList for search engines and AI agents,
3. a <noscript> list of plain links.

Run it after every edit to data/repositories.json:

    python tools/sync_repositories.py
"""

import html as html_module
import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
CONFIG = ROOT / "data" / "repositories.json"
INDEX = ROOT / "index.html"

TYPE_TO_SCHEMA = {
    "Web Portal": "WebApplication",
    "API": "WebAPI",
}


def replace_block(text, name, payload):
    """Replace whatever sits between <!-- name_START --> and <!-- name_END -->."""
    start = f"<!-- {name}_START -->"
    end = f"<!-- {name}_END -->"
    if text.count(start) != 1 or text.count(end) != 1:
        sys.exit(f"index.html must contain exactly one {start} and one {end}")
    head, rest = text.split(start, 1)
    _, tail = rest.split(end, 1)
    return f"{head}{start}{payload}{end}{tail}"


def build_jsonld(config):
    """schema.org ItemList of the curated repositories."""
    categories = {c["id"]: c["label"] for c in config["categories"]}
    items = []
    for position, repo in enumerate(config["repositories"], start=1):
        entry = {
            "@type": TYPE_TO_SCHEMA.get(repo["type"], "SoftwareSourceCode"),
            "name": repo.get("displayName", repo["name"]),
            "description": repo["description"],
            "codeRepository": repo["url"],
            "url": repo.get("liveUrl") or repo["url"],
            "programmingLanguage": repo["language"],
            "applicationCategory": categories.get(repo["category"], repo["category"]),
            "keywords": ", ".join(repo.get("topics", [])),
            "author": {"@type": "Person", "name": "Sakib Abrar Hossain"},
            "license": "https://opensource.org/licenses/MIT",
        }
        publication = repo.get("publication")
        if publication:
            citation = {"@type": "ScholarlyArticle", "name": publication["label"]}
            if publication.get("url"):
                citation["url"] = publication["url"]
            if publication.get("doi"):
                citation["identifier"] = f"https://doi.org/{publication['doi']}"
            entry["citation"] = citation
        items.append({"@type": "ListItem", "position": position, "item": entry})

    return {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Tools, Pipelines, Workflows & Analyses",
        "description": (
            "Curated computational tools, software packages, analytical pipelines, reproducible "
            "workflows, and scientific software by Sakib Abrar Hossain."
        ),
        "numberOfItems": len(items),
        "itemListElement": items,
    }


def build_noscript(config):
    """Plain-link list shown when JavaScript is unavailable."""
    categories = {c["id"]: c["label"] for c in config["categories"]}
    lines = [""]
    for repo in config["repositories"]:
        name = html_module.escape(repo.get("displayName", repo["name"]))
        description = html_module.escape(repo["description"])
        category = html_module.escape(categories.get(repo["category"], repo["category"]))
        type_label = html_module.escape(repo["type"])
        language = html_module.escape(repo["language"])
        url = html_module.escape(repo["url"])

        extras = []
        if repo.get("liveUrl"):
            extras.append(
                f'<a href="{html_module.escape(repo["liveUrl"])}" rel="noopener noreferrer">Live</a>'
            )
        publication = repo.get("publication")
        if publication and publication.get("url"):
            extras.append(
                f'<a href="{html_module.escape(publication["url"])}" rel="noopener noreferrer">'
                f'{html_module.escape(publication["label"])}</a>'
            )
        extra_html = f' · {" · ".join(extras)}' if extras else ""

        lines.append(
            f'            <li>\n'
            f'              <a href="{url}" rel="noopener noreferrer"><strong>{name}</strong></a>\n'
            f'              — {category} · {type_label} · {language}{extra_html}<br />\n'
            f'              {description}\n'
            f'            </li>'
        )
    lines.append("            ")
    return "\n".join(lines)


def main():
    config = json.loads(CONFIG.read_text())
    repositories = config["repositories"]

    names = [r["name"] for r in repositories]
    if len(names) != len(set(names)):
        sys.exit("data/repositories.json contains duplicate repository names")

    valid_categories = {c["id"] for c in config["categories"]} - {"all"}
    for repo in repositories:
        if repo["category"] not in valid_categories:
            sys.exit(f"{repo['name']}: unknown category '{repo['category']}'")

    inline = json.dumps(config, separators=(",", ":"), ensure_ascii=False)
    if "</script" in inline.lower():
        sys.exit("repository data contains a literal </script>; escape it before inlining")

    jsonld = json.dumps(build_jsonld(config), indent=2, ensure_ascii=False)

    text = INDEX.read_text()
    inline_block = (
        '\n  <script type="application/json" id="repositories-data">'
        + inline
        + "</script>\n"
    )
    jsonld_block = (
        '\n  <script type="application/ld+json" id="repositories-jsonld">\n'
        + jsonld
        + "\n  </script>\n"
    )
    text = replace_block(text, "REPO_INLINE", inline_block)
    text = replace_block(text, "REPO_JSONLD", jsonld_block)
    text = replace_block(text, "REPO_NOSCRIPT", build_noscript(config))
    INDEX.write_text(text)

    languages = sorted({r["language"] for r in repositories})
    by_category = {}
    for repo in repositories:
        by_category[repo["category"]] = by_category.get(repo["category"], 0) + 1

    print(f"Synced {len(repositories)} curated repositories into index.html")
    for category_id, count in by_category.items():
        print(f"  {category_id:<24} {count}")
    print(f"  languages: {', '.join(languages)}")


if __name__ == "__main__":
    main()

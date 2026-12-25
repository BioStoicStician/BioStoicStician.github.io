/**
 * Build the "For AI Agents" version of the site from the content the human version uses.
 *
 * Reads:   js/data.js, data/repositories.json, index.html (research areas, contact details,
 *          theme script, toggle) and the curated extras in profile.json
 *          (research contributions, DOI list, identifiers)
 * Writes:  llms.txt        the whole profile as Markdown
 *          ai/index.html   the same Markdown as a readable page that needs no JavaScript
 *          profile.json    fields that also exist in js/data.js or data/repositories.json
 *
 * Run it after every content edit (the deploy workflow runs it as well):
 *
 *     node tools/build_ai.mjs
 */
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = new URL("../", import.meta.url);
const read = (path) => readFileSync(new URL(path, ROOT), "utf8");
const write = (path, text) => writeFileSync(new URL(path, ROOT), text);
const SITE = "https://biostoicstician.github.io/";

const sandbox = { window: {} };
vm.runInNewContext(read("js/data.js"), sandbox);
const data = JSON.parse(JSON.stringify(sandbox.window.SITE_DATA));
const repos = JSON.parse(read("data/repositories.json"));
const profile = JSON.parse(read("profile.json"));
const page = read("index.html");

/* ---------- Text taken from index.html ---------- */

function must(value, what) {
  if (!value || !value.length) throw new Error(`build_ai: could not find ${what} in index.html`);
  return value;
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', nbsp: " ", rsquo: "’", ndash: "–", mdash: "—", shy: "" };
const plain = (html) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&(\w+);/g, (all, name) => {
      if (!(name in ENTITIES)) throw new Error(`build_ai: unknown entity ${all}`);
      return ENTITIES[name];
    })
    .replace(/\u00ad/g, "")
    .replace(/\s+/g, " ")
    .trim();
const find = (pattern, what) => must(page.match(pattern), what)[1];

const areas = must(
  [...page.matchAll(/<h3 class="ri-title">(.*?)<\/h3>\s*<p class="ri-desc">(.*?)<\/p>/gs)],
  "the research areas"
).map((m) => ({ title: plain(m[1]), text: plain(m[2]) }));
const currentResearch = plain(find(/<p>(My doctoral research.*?)<\/p>/s, "the introduction"));
const collaborationNote = plain(find(/<p class="impact-subhead-note">(.*?)<\/p>/s, "the collaboration note"));
const contactDetails = must(
  [...page.matchAll(/<span class="contact-label">(.*?)<\/span>\s*<span>(.*?)<\/span>/gs)],
  "the contact details"
).map((m) => ({ label: plain(m[1]), text: plain(m[2]) }));

/* ---------- Shared pieces ---------- */

const linkLabel = (label) => label.replace(/[\s\u00a0]*↗$/, "");
const developing = data.aboutMe.developingExperimentalSkills;
const expertise = data.keywords.filter((k) => !developing.includes(k));
const publications = data.publications;
const categoryLabel = Object.fromEntries(repos.categories.map((c) => [c.id, c.label]));
const [scholar, researchGate] = data.researchImpact.sources;
const experience = data.experience.map(({ logo, ...job }) => ({
  ...job,
  group: job.group.url ? job.group : { name: job.group.name },
  contributions: job.contributions.map((c) =>
    c.links ? { ...c, links: c.links.map((l) => ({ ...l, label: linkLabel(l.label) })) } : c
  )
}));

/* ---------- profile.json: refresh the shared fields, keep the curated ones ---------- */

const metric = (label) => Number(must(data.researchImpact.metrics.find((m) => m.label === label)?.value, label));
Object.assign(profile, {
  researchOverview: data.about.map(plain),
  currentResearchExpertise: expertise,
  developingExperimentalSkills: developing,
  experience
});
profile.futureCareerAspirations.statement = data.aboutMe.frontiers.text;
profile.aboutMe.researchPhilosophy = data.aboutMe.philosophy.text;
profile.aboutMe.perspectiveOnAI = data.aboutMe.aiPerspective.text;
profile.aboutMe.fundingAcknowledgements.statement = data.aboutMe.acknowledgements.text;
Object.assign(profile.researchImpact, {
  lastUpdated: data.researchImpact.lastUpdated,
  totalJournalArticles: metric("Total Journal Articles"),
  cumulativeJournalImpactFactor: metric("Cumulative Journal Impact Factor"),
  highestJournalImpactFactor: metric("Highest Journal Impact Factor"),
  coauthorInstitutions: data.researchImpact.coauthorInstitutions
});
Object.assign(profile.researchImpact.googleScholar, {
  citations: Number(scholar.citations),
  hIndex: Number(scholar.hIndex),
  i10Index: Number(scholar.extraValue)
});
Object.assign(profile.researchImpact.researchGate, {
  citations: Number(researchGate.citations),
  hIndex: Number(researchGate.hIndex)
});
profile.selectedPublications = publications.map((x) => {
  const doiUrl = x.url.startsWith("https://doi.org/") ? x.url : null;
  const submitted = x.venue.endsWith(" (Submitted)");
  return {
    title: x.title,
    authors: x.authors,
    ...(x.contributionNote ? { contributionNote: x.contributionNote } : {}),
    venue: x.venue.replace(" (Submitted)", ""),
    ...(submitted ? { status: "Submitted" } : {}),
    year: x.year,
    doi: doiUrl && doiUrl.replace("https://doi.org/", ""),
    doiUrl,
    ...(x.links ? { links: x.links } : {}),
    portalUrl: x.portalUrl || null,
    repositoryUrl: data.portals.find((portal) => portal.url === x.portalUrl)?.repoUrl || null
  };
});
for (const portal of profile.researchPortals) {
  portal.technology = data.portals.find((x) => x.slug === portal.slug).role.split(" · ")[1];
}
const software = profile.softwarePortfolio;
software.items = repos.repositories.map((r) => ({
  ...software.items.find((item) => item.repository === r.name),
  name: r.displayName || r.name,
  repository: r.name,
  description: r.description,
  category: categoryLabel[r.category],
  resourceType: r.type,
  topics: r.topics,
  url: r.url
}));
software.numberOfItems = software.items.length;
write("profile.json", `${JSON.stringify(profile, null, 2)}\n`);

/* ---------- Markdown ---------- */

const p = data.profile;
const grad = data.education.graduate;
const bullets = (items) => items.map((item) => `- ${item}`);
const doi = (value) => `https://doi.org/${value}`;
const bestAuthor = (authors) => authors.replace(/Sakib Abrar(?: Hossain)?/, "**$&**");

const portalLines = data.portals.flatMap((portal) => {
  const extra = profile.researchPortals.find((x) => x.slug === portal.slug);
  return [
    `### ${portal.name}`,
    "",
    portal.description,
    "",
    `- **Portal:** ${portal.url}`,
    ...(portal.repoUrl ? [`- **Repository:** ${portal.repoUrl}`] : []),
    ...(extra?.doi ? [`- **Publication:** ${doi(extra.doi)}`] : []),
    `- **Status:** ${portal.status}`,
    `- **Role:** ${portal.role.split(" · ")[0]}`,
    `- **Built with:** ${portal.role.split(" · ")[1]}`,
    ""
  ];
});

const repositoryLines = repos.categories
  .filter((c) => c.id !== "all")
  .flatMap((c) => [
    `### ${c.label}`,
    "",
    ...software.items
      .filter((item) => item.category === c.label)
      .flatMap((item) => {
        const papers = item.associatedPublications || (item.associatedPublication ? [item.associatedPublication] : []);
        return [
          `- **${item.name}** (${[item.resourceType, item.programmingLanguage, item.status].filter(Boolean).join(", ")}): ${item.description}`,
          `  - Repository: ${item.url}`,
          ...(item.liveApplication ? [`  - Live application: ${item.liveApplication}`] : []),
          ...papers.map((x) => `  - Publication: ${x.citation}, ${x.url}`)
        ];
      }),
    ""
  ]);

const experienceLines = experience.flatMap((job) => [
  `### ${job.role}, ${job.institution}`,
  "",
  `- **Group:** ${job.group.name}${job.group.url ? `, ${job.group.url}` : ""}`,
  ...(job.department ? [`- **Department:** ${job.department.name}`] : []),
  ...(job.supervisor ? [`- **Supervisor:** ${job.supervisor}`] : []),
  `- **Location:** ${job.location}`,
  `- **Period:** ${job.period}`,
  "",
  job.summary,
  "",
  ...job.contributions.flatMap((c) => [
    `- **${c.title}:** ${c.text}`,
    ...(c.links || []).map((l) => `  - ${l.label}: ${l.url}`)
  ]),
  ""
]);

const previousJob = experience[1];
const markdown = `${[
  `# ${p.name}`,
  "",
  `> ${p.role}, ${p.labName}, ${p.department}, ${p.institution}, ${p.location}.`,
  "",
  `- **Human version:** ${SITE}`,
  `- **This profile as a web page:** ${SITE}ai/`,
  `- **This profile as Markdown:** ${SITE}llms.txt`,
  `- **Structured profile (JSON):** ${SITE}profile.json`,
  `- **Software catalogue (JSON):** ${SITE}data/repositories.json`,
  `- **Last updated:** ${profile.lastUpdated}`,
  "",
  "## Professional profile",
  "",
  `- **Name:** ${p.name}`,
  `- **Position:** ${p.role}`,
  `- **Laboratory:** ${p.labName}, ${p.labUrl}`,
  `- **Supervisor:** ${experience[0].supervisor}`,
  `- **Department:** ${p.department}`,
  `- **Institution:** ${p.institution}, ${p.institutionUrl}`,
  `- **Location:** ${p.location}`,
  "",
  "## Research domains and interests",
  "",
  ...data.about.flatMap((text) => [plain(text), ""]),
  ...areas.flatMap((a) => [`### ${a.title}`, "", a.text, ""]),
  "## Current and previous research",
  "",
  `### Current: ${experience[0].institution}`,
  "",
  currentResearch,
  "",
  `### Previous: ${previousJob.institution}`,
  "",
  previousJob.summary,
  "",
  "### Contributions by area",
  "",
  ...profile.researchContributions.flatMap((c) => [
    `- **${c.domain}:** ${c.summary}`,
    ...c.dois.map((x) => `  - Publication: ${doi(x)}`)
  ]),
  "",
  "## Publications and research impact",
  "",
  `### Metrics (${data.researchImpact.lastUpdated})`,
  "",
  ...data.researchImpact.sources.map(
    (s) =>
      `- **${s.platform}:** ${s.citations} citations, h-index ${s.hIndex}${s.extraValue ? `, ${s.extraLabel} ${s.extraValue}` : ""}, ${s.url}`
  ),
  ...data.researchImpact.metrics.map((m) => `- **${m.label}:** ${m.value}${m.tooltip ? `. ${m.tooltip}` : ""}`),
  "",
  data.researchImpact.methodologicalNote,
  "",
  "### Featured publications",
  "",
  ...publications.flatMap((x) => [
    `- **${x.title}** (${x.year})`,
    `  - Authors: ${bestAuthor(x.authors)}`,
    ...(x.contributionNote ? [`  - Note: ${x.contributionNote}`] : []),
    `  - Venue: ${x.venue}`,
    ...(x.links ? x.links.map((l) => `  - ${l.label}: ${l.url}`) : x.url ? [`  - DOI: ${x.url}`] : []),
    ...(x.portalUrl ? [`  - ${x.portalLabel.replace(/ \(.*\)$/, "")}: ${x.portalUrl}`] : [])
  ]),
  "",
  `Further journal articles are linked by topic under Professional experience. Full list: ${scholar.url}`,
  "",
  "## Research portals and software",
  "",
  ...portalLines,
  "## GitHub repositories and computational workflows",
  "",
  `Selected repositories from ${repos.githubUrl}`,
  "",
  ...repositoryLines,
  "## Technical and experimental expertise",
  "",
  "### Computational",
  "",
  ...bullets(expertise),
  "",
  "### Experimental (developing)",
  "",
  ...bullets(developing),
  "",
  "## Professional experience",
  "",
  ...experienceLines,
  "## Education",
  "",
  ...grad.programs.map(
    (x) => `- **${x.degree}:** ${grad.institution}, ${grad.location}, ${x.period}`
  ),
  ...data.education.previous.map((x) => `- **${x.degree}:** ${x.focus}`),
  "",
  "## Collaborations",
  "",
  collaborationNote,
  "",
  ...bullets(data.researchImpact.coauthorInstitutions),
  "",
  "## Research philosophy and personal interests",
  "",
  ...["philosophy", "aiPerspective", "frontiers", "acknowledgements"].flatMap((key) => [
    `### ${data.aboutMe[key].heading}`,
    "",
    data.aboutMe[key].text,
    ""
  ]),
  "## Contact and professional profiles",
  "",
  ...contactDetails.map((c) => `- **${c.label}:** ${c.text}`),
  ...data.links.map((l) => `- **${l.label}:** ${l.url}`),
  `- **Wikidata:** https://www.wikidata.org/wiki/${p.wikidataId}`
].join("\n")}\n`;
write("llms.txt", markdown);

/* ---------- Markdown to HTML (only the syntax used above) ---------- */

const escape = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function inline(text) {
  let out = "";
  let last = 0;
  for (const m of text.matchAll(/\*\*(.+?)\*\*|https?:\/\/[^\s<>)]*[^\s<>).,;:]/g)) {
    out += escape(text.slice(last, m.index));
    out += m[1] ? `<strong>${escape(m[1])}</strong>` : `<a href="${escape(m[0])}">${escape(m[0])}</a>`;
    last = m.index + m[0].length;
  }
  return out + escape(text.slice(last));
}

function toHtml(source) {
  const out = [];
  const contents = [];
  let depth = 0; // open list levels
  const setDepth = (next) => {
    while (depth > next) {
      out.push("</li></ul>");
      depth -= 1;
    }
  };
  for (const line of source.split("\n")) {
    const item = line.match(/^( *)- (.*)$/);
    if (item) {
      const level = item[1].length / 2 + 1;
      if (level > depth) out.push("<ul>");
      else {
        setDepth(level);
        out.push("</li>");
      }
      depth = level;
      out.push(`<li>${inline(item[2])}`);
      continue;
    }
    setDepth(0);
    if (!line) continue;
    const heading = line.match(/^(#{1,3}) (.*)$/);
    if (!heading) {
      out.push(line.startsWith("> ") ? `<blockquote><p>${inline(line.slice(2))}</p></blockquote>` : `<p>${inline(line)}</p>`);
      continue;
    }
    const level = heading[1].length;
    const id = slug(heading[2]);
    if (level === 2) {
      if (contents.length) out.push("</section>");
      out.push(`<section aria-labelledby="${id}">`);
      contents.push({ id, title: heading[2] });
    }
    out.push(`<h${level}${level === 2 ? ` id="${id}"` : ""}>${escape(heading[2])}</h${level}>`);
  }
  setDepth(0);
  out.push("</section>");
  return { html: out.join("\n"), contents };
}

/* ---------- ai/index.html ---------- */

const { html, contents } = toHtml(markdown);
const hash = (path) => createHash("sha256").update(read(path)).digest("hex").slice(0, 8);
const themeScript = find(/(\/\/ Follow the browser or system theme.*?\}\)\(\);)/s, "the theme script");
const themeButton = find(/(<button\s+class="icon-btn"\s+id="theme-toggle".*?<\/button>)/s, "the theme button");
const toggle = find(/(<nav class="mode-switch".*?<\/nav>)/s, "the view toggle")
  .replace('href="#top" aria-current="page"', 'href="../"')
  .replace('href="ai/"', 'href="#top" aria-current="page"');
const description = `${p.name}, ${p.role} at the ${p.labName}, ${p.institution}: the full profile as structured, plain-text Markdown for AI agents, crawlers and anyone who prefers text.`;
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${SITE}ai/#webpage`,
  url: `${SITE}ai/`,
  name: `${p.name}: text version for AI agents`,
  description,
  inLanguage: "en",
  dateModified: profile.lastUpdated,
  isPartOf: { "@id": `${SITE}#website` },
  about: { "@type": "Person", "@id": `${SITE}#person`, name: p.name, url: SITE },
  encoding: [
    { "@type": "MediaObject", encodingFormat: "text/markdown", contentUrl: `${SITE}llms.txt` },
    { "@type": "MediaObject", encodingFormat: "application/json", contentUrl: `${SITE}profile.json` }
  ]
};

mkdirSync(new URL("ai/", ROOT), { recursive: true });
write(
  "ai/index.html",
  `<!DOCTYPE html>
<!-- Generated by tools/build_ai.mjs. Do not edit by hand. -->
<html lang="en" data-theme="dark">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escape(p.name)} | For AI Agents</title>
  <meta name="description" content="${escape(description)}" />
  <meta name="author" content="${escape(p.name)}" />
  <meta name="robots" content="index, follow, max-snippet:-1" />
  <meta name="theme-color" content="#050914" />
  <link rel="canonical" href="${SITE}ai/" />
  <link rel="alternate" type="text/html" href="${SITE}" title="Human version" />
  <link rel="alternate" type="text/markdown" href="${SITE}llms.txt" title="This profile as Markdown" />
  <link rel="alternate" type="application/json" href="${SITE}profile.json" title="Structured JSON profile" />
  <link rel="icon" type="image/svg+xml" href="../assets/favicon.svg" />
  <meta property="og:url" content="${SITE}ai/" />
  <meta property="og:type" content="profile" />
  <meta property="og:title" content="${escape(p.name)} | For AI Agents" />
  <meta property="og:description" content="${escape(description)}" />
  <meta property="og:image" content="${find(/property="og:image" content="([^"]+)"/, "the preview image")}" />
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500&display=swap" />
  <link rel="stylesheet" href="../${find(/href="(css\/style\.css[^"]*)"/, "the stylesheet")}" />
  <link rel="stylesheet" href="../css/ai.css?v=${hash("css/ai.css")}" />
  <script>
    ${themeScript}
  </script>
  <script src="../js/ai.js?v=${hash("js/ai.js")}" defer></script>
</head>
<body class="ai-page">
  <a class="skip-link" href="#main">Skip to content</a>

  <header class="site-header" id="top" tabindex="-1">
    <div class="container header-inner">
      <span class="ai-path" aria-hidden="true">~/sakib-abrar-hossain</span>
      <div class="header-actions">
        ${toggle}
        ${themeButton}
      </div>
    </div>
  </header>

  <div class="container ai-layout">
    <div class="ai-toolbar" role="group" aria-label="Page tools">
      <button type="button" id="ai-copy" data-source="../llms.txt" hidden>Copy Markdown</button>
      <a href="../llms.txt" download="sakib-abrar-hossain.md">Download Markdown</a>
      <a href="../profile.json" download="sakib-abrar-hossain.json">Download JSON</a>
      <a href="../">Return to Human View</a>
      <span class="sr-only" id="ai-status" role="status"></span>
    </div>

    <nav class="ai-contents" aria-label="Contents">
      <p>Contents</p>
      <ol>
${contents.map((c) => `        <li><a href="#${c.id}">${escape(c.title)}</a></li>`).join("\n")}
      </ol>
    </nav>

    <main id="main">
      <p class="ai-prompt" aria-hidden="true">cat sakib-abrar-hossain.md</p>
      <article class="ai-doc">
${html}
      </article>
      <p class="ai-eof">EOF. Thanks for reading, human or otherwise.</p>
    </main>
  </div>
</body>
</html>
`
);

console.log(`Built ai/index.html, llms.txt and profile.json in ${fileURLToPath(ROOT)}`);

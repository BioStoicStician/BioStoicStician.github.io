(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

  const REDUCED_MOTION =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const ICONS = {
    scholar:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12v5c0 1.66 2.69 3 6 3s6-1.34 6-3v-5"/></svg>',
    researchgate:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M9 16V8h3.2a2.3 2.3 0 0 1 0 4.6H9"/><path d="m12.5 12.6 2.8 3.4"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>',
    orcid:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M8.5 10v5.5"/><circle cx="8.5" cy="7.5" r=".6" fill="currentColor"/><path d="M11.5 15.5V10h2.2a2.75 2.75 0 0 1 0 5.5h-2.2Z"/></svg>',
    github:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>',
    lab:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"/><path d="M10 3v6.5L4.8 18.4A2 2 0 0 0 6.5 21h11a2 2 0 0 0 1.7-2.6L14 9.5V3"/><path d="M8.5 14h7"/></svg>'
  };

  /* Bespoke animated scientific SVG glyphs for the 4 Research Domain cards */
  const AREA_GLYPHS = [
    // 01: Neurodegenerative & Mitochondrial Proteomics Interactome
    `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="18" stroke="var(--accent)" stroke-opacity="0.28" stroke-width="1.2" class="svg-dash"/>
      <g class="svg-spin-slow">
        <line x1="24" y1="24" x2="36" y2="14" stroke="var(--accent)" stroke-width="1.3" stroke-opacity="0.7"/>
        <line x1="24" y1="24" x2="11" y2="17" stroke="var(--accent-2)" stroke-width="1.3" stroke-opacity="0.7"/>
        <line x1="24" y1="24" x2="35" y2="35" stroke="var(--accent-3)" stroke-width="1.3" stroke-opacity="0.7"/>
        <line x1="24" y1="24" x2="13" y2="34" stroke="var(--accent)" stroke-width="1.3" stroke-opacity="0.7"/>
        <circle cx="36" cy="14" r="3" fill="var(--accent)"/>
        <circle cx="11" cy="17" r="2.7" fill="var(--accent-2)"/>
        <circle cx="35" cy="35" r="2.8" fill="var(--accent-3)"/>
        <circle cx="13" cy="34" r="2.5" fill="var(--accent)"/>
      </g>
      <circle cx="24" cy="24" r="5" fill="var(--accent)" class="svg-pulse"/>
    </svg>`,
    // 02: Structural Bioinformatics & Single-Cell / Spatial Multi-Omics
    `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g class="svg-float">
        <circle cx="15" cy="17" r="3.2" fill="var(--accent)" class="svg-pulse"/>
        <circle cx="21" cy="14" r="2.2" fill="var(--accent)" fill-opacity="0.8"/>
        <circle cx="13" cy="23" r="2.1" fill="var(--accent)" fill-opacity="0.75"/>
        <circle cx="33" cy="16" r="3" fill="var(--accent-2)" class="svg-pulse-delay"/>
        <circle cx="37" cy="22" r="2.2" fill="var(--accent-2)" fill-opacity="0.8"/>
        <circle cx="29" cy="21" r="1.9" fill="var(--accent-2)" fill-opacity="0.75"/>
        <circle cx="23" cy="33" r="3.2" fill="var(--accent-3)" class="svg-pulse"/>
        <circle cx="29" cy="35" r="2.2" fill="var(--accent-3)" fill-opacity="0.8"/>
        <circle cx="18" cy="36" r="2" fill="var(--accent-3)" fill-opacity="0.75"/>
      </g>
      <path d="M15 17 Q24 22 33 16" stroke="var(--text-muted)" stroke-opacity="0.45" stroke-width="1.1" class="svg-dash"/>
      <path d="M15 17 Q18 26 23 33" stroke="var(--text-muted)" stroke-opacity="0.45" stroke-width="1.1" class="svg-dash"/>
    </svg>`,
    // 03: AI & Knowledge Graph Therapeutics (Molecular Ring + KG)
    `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <polygon points="24,10 35,16.5 35,29.5 24,36 13,29.5 13,16.5" stroke="var(--accent-2)" stroke-width="1.5" fill="var(--accent-2-soft)" class="svg-float"/>
      <polygon points="24,15 30.8,19 30.8,27 24,31 17.2,27 17.2,19" stroke="var(--accent)" stroke-width="1.1" stroke-opacity="0.8" class="svg-dash"/>
      <circle cx="24" cy="10" r="2.6" fill="var(--accent)" class="svg-pulse"/>
      <circle cx="35" cy="29.5" r="2.6" fill="var(--accent-3)" class="svg-pulse-delay"/>
      <circle cx="13" cy="29.5" r="2.6" fill="var(--accent-2)" class="svg-pulse"/>
      <circle cx="24" cy="23" r="2.4" fill="var(--accent)"/>
    </svg>`,
    // 04: Agentic AI & Lab-in-the-Loop Discovery (Closed-Loop Orbit)
    `<svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <g class="svg-spin-slow">
        <path d="M24 7 A17 17 0 0 1 41 24" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
        <path d="M24 41 A17 17 0 0 1 7 24" stroke="var(--accent-2)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="41" cy="24" r="2.8" fill="var(--accent)"/>
        <circle cx="7" cy="24" r="2.8" fill="var(--accent-2)"/>
      </g>
      <g class="svg-spin-reverse">
        <circle cx="24" cy="24" r="10" stroke="var(--accent-3)" stroke-width="1.3" stroke-opacity="0.75" class="svg-dash"/>
        <circle cx="24" cy="14" r="2.3" fill="var(--accent-3)"/>
      </g>
      <circle cx="24" cy="24" r="3.6" fill="var(--accent)" class="svg-pulse"/>
    </svg>`
  ];

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function highlightAuthor(authors) {
    const safe = escapeHtml(authors);
    return safe.replace(
      /(M\.\s*S\.\s*A\.\s*Hossain|S\.\s*A\.\s*Hossain|Sakib Abrar Hossain|Sakib Abrar)/g,
      '<strong class="author-self">$1</strong>'
    );
  }

  /* ------------------------------------------------------------------
     1. Populate Profile, Marquee, About, Research Domain, Portals, etc.
     ------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    const statusEl = document.getElementById("hero-status");
    const nameEl = document.getElementById("hero-name");
    const taglineEl = document.getElementById("hero-tagline");
    const footerYearEl = document.getElementById("footer-year");

    if (statusEl) statusEl.textContent = p.statusBadge;
    if (nameEl) nameEl.textContent = p.name;
    if (taglineEl) taglineEl.textContent = p.tagline;
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

    const heroLinksEl = document.getElementById("hero-links");
    if (heroLinksEl) {
      heroLinksEl.innerHTML = data.links
        .map(
          (item) => `
          <a class="profile-pill" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            ${ICONS[item.icon] || ""}
            <span>${escapeHtml(item.label)}</span>
          </a>`
        )
        .join("");
    }

    const contactLinksEl = document.getElementById("contact-links");
    if (contactLinksEl) {
      const connectIcons = new Set(["linkedin", "lab"]);
      contactLinksEl.innerHTML = data.links
        .filter((item) => connectIcons.has(item.icon))
        .map(
          (item) => `
          <a class="contact-link-card" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">
            <span class="contact-link-left">
              ${ICONS[item.icon] || ""}
              <span>${escapeHtml(item.label)}</span>
            </span>
            <span aria-hidden="true">↗</span>
          </a>`
        )
        .join("");
    }
  }

  function renderMarquee() {
    const track = document.getElementById("marquee-track");
    if (!track || !Array.isArray(data.keywords)) return;
    const items = data.keywords
      .map((kw) => `<span class="marquee-item">${escapeHtml(kw)}</span>`)
      .join("");
    // Duplicate track for seamless infinite marquee loop
    track.innerHTML = items + items;
  }

  function renderAbout() {
    const aboutEl = document.getElementById("about-prose");
    if (aboutEl) {
      aboutEl.innerHTML = data.about.map((para) => `<p>${para}</p>`).join("");
    }

    const kwEl = document.getElementById("keyword-cloud");
    if (kwEl) {
      kwEl.innerHTML = data.keywords
        .map((kw) => `<li class="keyword-chip">${escapeHtml(kw)}</li>`)
        .join("");
    }
  }

  function renderResearchImpact() {
    const impact = data.researchImpact;
    if (!impact) return;

    const updatedEl = document.getElementById("impact-updated");
    if (updatedEl && impact.lastUpdated) {
      updatedEl.textContent = `Last updated: ${impact.lastUpdated}`;
    }

    const sourcesEl = document.getElementById("impact-sources");
    if (sourcesEl && Array.isArray(impact.sources)) {
      sourcesEl.innerHTML = impact.sources
        .map((src) => {
          const hasStats = Boolean(src.citations || src.hIndex);
          const statsHtml = hasStats
            ? `<div class="impact-source-metrics">
                ${
                  src.citations
                    ? `<span class="impact-mini-stat"><span class="impact-mini-val">${escapeHtml(src.citations)}</span><span class="impact-mini-lbl">Citations</span></span>`
                    : ""
                }
                ${
                  src.hIndex
                    ? `<span class="impact-mini-stat"><span class="impact-mini-val">${escapeHtml(src.hIndex)}</span><span class="impact-mini-lbl">h-index</span></span>`
                    : ""
                }
                ${
                  src.extraValue
                    ? `<span class="impact-mini-stat"><span class="impact-mini-val">${escapeHtml(src.extraValue)}</span><span class="impact-mini-lbl">${escapeHtml(src.extraLabel || "")}</span></span>`
                    : ""
                }
              </div>`
            : `<span class="impact-source-cta">${escapeHtml(src.extraValue || "View Profile ↗")}</span>`;

          return `
            <a class="impact-source-card" href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">
              <span class="impact-source-title">${escapeHtml(src.platform)} ↗</span>
              ${statsHtml}
            </a>`;
        })
        .join("");
    }

    const metricsEl = document.getElementById("impact-metrics");
    if (metricsEl && Array.isArray(impact.metrics)) {
      metricsEl.innerHTML = impact.metrics
        .map(
          (m) => `
          <div class="impact-kpi" data-accent="${escapeHtml(m.accent || "teal")}">
            <div class="impact-kpi-top">
              <span class="impact-kpi-val">${escapeHtml(m.value)}</span>
              ${
                m.tooltip
                  ? `<button type="button" class="info-tip-btn" aria-label="Methodological note for ${escapeHtml(m.label)}">i<span class="info-tip-pop" role="tooltip">${escapeHtml(m.tooltip)}</span></button>`
                  : ""
              }
            </div>
            <span class="impact-kpi-label">${escapeHtml(m.label)}</span>
          </div>`
        )
        .join("");
    }

    const instEl = document.getElementById("impact-institutions");
    if (instEl && Array.isArray(impact.coauthorInstitutions)) {
      instEl.innerHTML = impact.coauthorInstitutions
        .map((inst) => `<li class="impact-inst-chip">${escapeHtml(inst)}</li>`)
        .join("");
    }

    const footEl = document.getElementById("impact-footnote");
    if (footEl && impact.methodologicalNote) {
      footEl.textContent = impact.methodologicalNote;
    }
  }

  function renderPillars() {
    const grid = document.getElementById("pillars-grid");
    if (!grid) return;

    grid.innerHTML = data.researchPillars
      .map(
        (pillar, idx) => `
        <article class="pillar-card spotlight-card" data-reveal style="--reveal-delay: ${idx * 75}ms">
          <div class="pillar-top">
            <div class="bio-glyph">${AREA_GLYPHS[idx % AREA_GLYPHS.length]}</div>
          </div>
          <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
          <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
          <div class="tag-row">
            ${pillar.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function stripTags(html) {
    return String(html).replace(/<[^>]+>/g, "");
  }

  function readCuratedRepositories() {
    const inlineEl = document.getElementById("repositories-data");
    if (!inlineEl) return null;
    try {
      return JSON.parse(inlineEl.textContent || "");
    } catch (_) {
      return null;
    }
  }

  function buildAIMarkdown() {
    const p = data.profile;
    const repoConfig = readCuratedRepositories();
    const softwareLines = [];

    if (repoConfig && Array.isArray(repoConfig.repositories) && repoConfig.repositories.length) {
      softwareLines.push(
        "## Selected Software & Research Workflows (Curated Portfolio)",
        `Curated computational tools, software packages, analytical pipelines, reproducible workflows, web portals, and scientific APIs (${repoConfig.repositories.length} selected repositories).`,
        "- Portfolio section: https://biostoicstician.github.io/#tools",
        "- Machine-readable catalog: https://biostoicstician.github.io/data/repositories.json",
        ""
      );

      const categoryMap = new Map();
      (repoConfig.categories || [])
        .filter((c) => c.id !== "all")
        .forEach((c) => categoryMap.set(c.id, { label: c.label, items: [] }));

      repoConfig.repositories.forEach((r) => {
        if (!categoryMap.has(r.category)) {
          categoryMap.set(r.category, { label: r.category, items: [] });
        }
        categoryMap.get(r.category).items.push(r);
      });

      categoryMap.forEach((group) => {
        if (!group.items.length) return;
        softwareLines.push(`### ${group.label}`);
        group.items.forEach((r) => {
          const title = r.displayName || r.name;
          const archTag = r.archived ? ", Archived" : "";
          softwareLines.push(
            `- **${title}** (${r.type}, ${r.language}${archTag}) — ${r.description}`
          );
          softwareLines.push(`  - Repository: ${r.url}`);
          if (r.liveUrl) softwareLines.push(`  - Live application: ${r.liveUrl}`);
          if (r.publication) {
            const pubLink = r.publication.url ? ` — ${r.publication.url}` : "";
            softwareLines.push(`  - Associated publication: ${r.publication.label}${pubLink}`);
          }
        });
        softwareLines.push("");
      });
    }

    const lines = [
      `# ${p.name}`,
      "",
      `> ${p.role} — ${p.department}, ${p.labName}, ${p.institution}, ${p.location}.`,
      "",
      "## Canonical URLs",
      "- Website: https://biostoicstician.github.io/",
      "- AI-Friendly Text (llms.txt): https://biostoicstician.github.io/llms.txt",
      "- Structured JSON Profile: https://biostoicstician.github.io/profile.json",
      "- Curated Software Portfolio (JSON): https://biostoicstician.github.io/data/repositories.json",
      ...(p.wikidataId ? [`- Wikidata: https://www.wikidata.org/wiki/${p.wikidataId}`] : []),
      ...data.links.map((l) => `- ${l.label}: ${l.url}`),
      "",
      "## Research Overview",
      ...data.about.map((para) => `${stripTags(para)}\n`),
      "## Current Research Expertise",
      ...data.keywords.map((kw) => `- ${kw}`),
      "",
      ...(data.aboutMe && Array.isArray(data.aboutMe.developingExperimentalSkills)
        ? [
            "## Developing Experimental Skills",
            ...data.aboutMe.developingExperimentalSkills.map((s) => `- ${s}`),
            ""
          ]
        : []),
      ...(data.researchImpact
        ? [
            `## Research Impact Summary (Last updated: ${data.researchImpact.lastUpdated})`,
            ...data.researchImpact.sources.map((s) =>
              s.citations
                ? `- ${s.platform}: ${s.citations} citations · h-index ${s.hIndex}${s.extraValue ? ` · ${s.extraLabel} ${s.extraValue}` : ""} (${s.url})`
                : `- ${s.platform}: ${s.url}`
            ),
            ...data.researchImpact.metrics.map((m) => `- ${m.label}: ${m.value}`),
            `- Coauthor Institutions (Google Scholar): ${data.researchImpact.coauthorInstitutions.join(", ")}`,
            `- Note: ${data.researchImpact.methodologicalNote}`,
            ""
          ]
        : []),
      "## Research Domain",
      ...data.researchPillars.map(
        (a, i) => `${i + 1}. **${a.title}**: ${a.description}`
      ),
      "",
      "## Selected Publications",
      ...data.publications.filter((pub) => !pub.excludeFromProfileExports).map(
        (pub) =>
          `- **${pub.year}** — ${pub.authors}. *${pub.title}*. **${pub.venue}**.${
            pub.url ? ` DOI: ${pub.url}` : ""
          }${pub.portalUrl ? ` | Portal: ${pub.portalUrl}` : ""}`
      ),
      "",
      "## Interactive Web Portals & Databases (Lead Developer)",
      ...data.portals.map(
        (pt) =>
          `- **${pt.name} (\`${pt.slug}\`)** [${pt.status}]: ${pt.url}${
            pt.repoUrl ? ` | Repo: ${pt.repoUrl}` : ""
          }\n  ${pt.description}`
      ),
      "",
      ...softwareLines,
      "## Research Experience",
      ...data.experience.map(
        (exp) =>
          `- **${exp.role}** — ${exp.organization}, ${exp.location} (${exp.period})\n` +
          exp.highlights.map((h) => `  - ${h}`).join("\n")
      ),
      "",
      "## Education",
      ...data.education.map((edu) => {
        const meta = [edu.institution, edu.location].filter(Boolean).join(", ");
        const status = edu.status ? ` (${edu.status})` : "";
        const details = edu.details ? ` — ${edu.details}` : "";
        return `- **${edu.degree}**${status}${meta ? ` — ${meta}` : ""}${details}`;
      }),
      ...(data.aboutMe
        ? [
            "",
            "## About Me",
            "",
            `### ${data.aboutMe.philosophy.heading}`,
            data.aboutMe.philosophy.text,
            "",
            `### ${data.aboutMe.aiPerspective.heading}`,
            data.aboutMe.aiPerspective.text,
            "",
            `### Future Career Aspirations — ${data.aboutMe.frontiers.heading}`,
            data.aboutMe.frontiers.text,
            "",
            `### ${data.aboutMe.acknowledgements.heading}`,
            data.aboutMe.acknowledgements.text,
            "",
            "### Personal Motto",
            `*${data.aboutMe.motto}*`
          ]
        : [])
    ];
    return lines.join("\n");
  }

  function buildAIJson() {
    const p = data.profile;
    const repoConfig = readCuratedRepositories();
    const catLabels = {};
    if (repoConfig && Array.isArray(repoConfig.categories)) {
      repoConfig.categories.forEach((c) => {
        catLabels[c.id] = c.label;
      });
    }

    const softwareItems =
      repoConfig && Array.isArray(repoConfig.repositories)
        ? repoConfig.repositories.map((r) => ({
            name: r.displayName || r.name,
            repository: r.name,
            description: r.description,
            category: catLabels[r.category] || r.category,
            resourceType: r.type,
            programmingLanguage: r.language,
            topics: r.topics || [],
            url: r.url,
            ...(r.liveUrl ? { liveApplication: r.liveUrl } : {}),
            ...(r.publication
              ? {
                  associatedPublication: {
                    citation: r.publication.label,
                    ...(r.publication.doi ? { doi: r.publication.doi } : {}),
                    ...(r.publication.url ? { url: r.publication.url } : {})
                  }
                }
              : {}),
            ...(r.archived ? { status: "Archived" } : {})
          }))
        : [];

    return JSON.stringify(
      {
        "@context": "https://schema.org",
        "@type": "Person",
        name: p.name,
        jobTitle: p.role,
        url: "https://biostoicstician.github.io/",
        affiliation: {
          "@type": "Organization",
          name: `${p.labName}, ${p.department}, ${p.institution}`,
          url: p.labUrl,
          location: p.location
        },
        identifiers: {
          orcid: p.orcid,
          scopus: p.scopusId,
          ...(p.wikidataId ? { wikidata: p.wikidataId } : {})
        },
        sameAs: [
          ...(p.wikidataId ? [`https://www.wikidata.org/wiki/${p.wikidataId}`] : []),
          ...data.links.map((l) => l.url)
        ],
        researchOverview: data.about.map(stripTags),
        currentResearchExpertise: data.keywords,
        ...(data.aboutMe
          ? {
              developingExperimentalSkills: data.aboutMe.developingExperimentalSkills,
              futureCareerAspirations: {
                title: data.aboutMe.frontiers.heading,
                sectors: ["Academia", "Industry"],
                statement: data.aboutMe.frontiers.text
              },
              aboutMe: {
                researchPhilosophy: data.aboutMe.philosophy.text,
                perspectiveOnAI: data.aboutMe.aiPerspective.text,
                fundingAcknowledgements: {
                  statement: data.aboutMe.acknowledgements.text,
                  supporters: data.aboutMe.acknowledgements.supporters
                },
                personalMotto: data.aboutMe.motto
              }
            }
          : {}),
        ...(data.researchImpact ? { researchImpact: data.researchImpact } : {}),
        researchAreas: data.researchPillars.map((a) => ({
          title: a.title,
          description: a.description,
          tags: a.tags
        })),
        interactivePortals: data.portals.map((pt) => ({
          name: pt.name,
          slug: pt.slug,
          url: pt.url,
          ...(pt.repoUrl ? { repositoryUrl: pt.repoUrl } : {}),
          status: pt.status,
          published: pt.published,
          role: pt.role,
          description: pt.description
        })),
        selectedPublications: data.publications.filter((pub) => !pub.excludeFromProfileExports).map((pub) => ({
          title: pub.title,
          authors: pub.authors,
          venue: pub.venue,
          year: pub.year,
          doi: pub.url ? pub.url.replace(/^https?:\/\/doi\.org\//i, "") : null,
          doiUrl: pub.url || null,
          portalUrl: pub.portalUrl || null
        })),
        ...(softwareItems.length
          ? {
              softwarePortfolio: {
                name: "Tools, Pipelines, Workflows & Analyses",
                url: "https://biostoicstician.github.io/#tools",
                configurationFile: "https://biostoicstician.github.io/data/repositories.json",
                numberOfItems: softwareItems.length,
                items: softwareItems
              }
            }
          : {}),
        experience: data.experience,
        education: data.education.map((e) => ({
          degree: e.degree,
          ...(e.status ? { status: e.status } : {}),
          ...(e.institution ? { institution: e.institution } : {}),
          ...(e.location ? { location: e.location } : {}),
          ...(e.details ? { details: e.details } : {})
        }))
      },
      null,
      2
    );
  }

  function setupAIAgentModal() {
    const openBtn = document.getElementById("ai-agent-open");
    const closeBtn = document.getElementById("ai-agent-close");
    const modal = document.getElementById("ai-agent-modal");
    const outputEl = document.getElementById("ai-modal-output");
    const copyBtn = document.getElementById("ai-copy-btn");
    const formatTabs = Array.from(document.querySelectorAll(".ai-format-tab"));
    if (!modal || !outputEl) return;

    let currentFormat = "markdown";
    const cache = {
      markdown: buildAIMarkdown(),
      json: buildAIJson()
    };

    function renderFormat(fmt) {
      currentFormat = fmt;
      outputEl.textContent = cache[fmt] || "";
      formatTabs.forEach((tab) => {
        const active = tab.dataset.format === fmt;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      });
    }

    // Hydrate with canonical llms.txt and profile.json so the modal always matches
    // the exact machine-readable files (including software, workflows, DOIs, and contributions).
    fetch("llms.txt?v=20261218a")
      .then((r) => (r.ok ? r.text() : null))
      .then((txt) => {
        if (txt && txt.trim()) {
          cache.markdown = txt.trim();
          if (!modal.hidden && currentFormat === "markdown") renderFormat("markdown");
        }
      })
      .catch(() => {});

    fetch("profile.json?v=20261218a")
      .then((r) => (r.ok ? r.text() : null))
      .then((txt) => {
        if (txt && txt.trim()) {
          cache.json = txt.trim();
          if (!modal.hidden && currentFormat === "json") renderFormat("json");
        }
      })
      .catch(() => {});

    function openModal() {
      renderFormat(currentFormat);
      modal.hidden = false;
      document.body.style.overflow = "hidden";
      const nav = document.getElementById("site-nav");
      const menuBtn = document.getElementById("menu-toggle");
      if (nav) nav.classList.remove("is-open");
      if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
      if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
      modal.hidden = true;
      document.body.style.overflow = "";
      if (openBtn) openBtn.focus();
    }

    if (openBtn) openBtn.addEventListener("click", openModal);
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeModal();
    });

    formatTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        renderFormat(tab.dataset.format || "markdown");
      });
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = cache[currentFormat] || "";
        try {
          await navigator.clipboard.writeText(text);
        } catch (_) {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        const orig = copyBtn.textContent;
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => {
          copyBtn.textContent = orig;
        }, 1800);
      });
    }

    if (window.location.hash === "#for-ai-agents") {
      openModal();
    }
  }

  function renderPortals() {
    const grid = document.getElementById("portals-grid");
    if (!grid || !Array.isArray(data.portals)) return;

    grid.innerHTML = data.portals
      .map(
        (portal, idx) => `
        <article class="portal-card spotlight-card" data-reveal style="--reveal-delay: ${idx * 85}ms">
          <div class="portal-head">
            <span class="portal-status ${portal.published ? "" : "is-prepub"}">
              ${escapeHtml(portal.status)}
            </span>
          </div>
          <h3 class="portal-title">${escapeHtml(portal.name)}</h3>
          <p class="portal-role">${escapeHtml(portal.role)}</p>
          <p class="portal-desc">${escapeHtml(portal.description)}</p>
          <div class="tag-row">
            ${(portal.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
          <div class="portal-footer">
            <span class="portal-slug">/${escapeHtml(portal.slug)}</span>
            <div class="portal-footer-actions">
              ${
                portal.repoUrl
                  ? `<a
              href="${escapeHtml(portal.repoUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-secondary btn-sm"
            >Source ↗</a>`
                  : ""
              }
              <a
                href="${escapeHtml(portal.url)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-primary btn-sm"
              >
                Launch Portal ↗
              </a>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderExperience() {
    const container = document.getElementById("experience-timeline");
    if (!container) return;

    container.innerHTML = data.experience
      .map((item, idx) => {
        const orgHtml = item.organizationUrl
          ? `<a href="${escapeHtml(item.organizationUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">${escapeHtml(item.organization)} ↗</a>`
          : escapeHtml(item.organization);

        return `
          <article class="timeline-item spotlight-card" data-reveal style="--reveal-delay: ${idx * 90}ms">
            <div class="timeline-head">
              <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
              <span class="timeline-period">${escapeHtml(item.period)}</span>
            </div>
            <p class="timeline-org">
              ${orgHtml}
              ${item.location ? ` <span class="timeline-location">· ${escapeHtml(item.location)}</span>` : ""}
            </p>
            <ul class="timeline-bullets">
              ${item.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
            </ul>
          </article>`;
      })
      .join("");
  }

  function renderEducation() {
    const grid = document.getElementById("education-grid");
    if (!grid) return;

    grid.innerHTML = data.education
      .map((edu, idx) => {
        const status = (edu.status || "").trim();
        const isCurrent = status.toLowerCase().includes("progress");
        const instParts = [edu.institution, edu.location].filter(Boolean).join(" · ");
        return `
          <article class="edu-card spotlight-card ${isCurrent ? "is-current" : ""}" data-reveal style="--reveal-delay: ${idx * 75}ms">
            <div class="edu-top">
              <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
              ${status ? `<span class="edu-status">${escapeHtml(status)}</span>` : ""}
            </div>
            ${instParts ? `<p class="edu-institution">${escapeHtml(instParts)}</p>` : ""}
            ${edu.details ? `<p class="edu-details">${escapeHtml(edu.details)}</p>` : ""}
          </article>`;
      })
      .join("");
  }

  /* ------------------------------------------------------------------
     2. Publications Filtering & Search
     ------------------------------------------------------------------ */
  let currentFilter = "all";
  let currentQuery = "";

  function updateFilterCounts() {
    const tabs = document.querySelectorAll("#pub-filters .filter-tab");
    tabs.forEach((tab) => {
      const key = tab.dataset.filter;
      const count =
        key === "all"
          ? data.publications.length
          : data.publications.filter((pub) => pub.category === key).length;
      const baseLabel = tab.textContent.replace(/\s*\(\d+\)$/, "").trim();
      tab.textContent = `${baseLabel} (${count})`;
    });
  }

  function renderPublications() {
    const listEl = document.getElementById("pub-list");
    const emptyEl = document.getElementById("pub-empty");
    if (!listEl) return;

    const query = currentQuery.trim().toLowerCase();
    const filtered = data.publications.filter((pub) => {
      const matchesCategory =
        currentFilter === "all" || pub.category === currentFilter;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        pub.title,
        pub.authors,
        pub.venue,
        String(pub.year),
        pub.categoryLabel,
        ...(pub.tags || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(query);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = "";
      if (emptyEl) emptyEl.hidden = false;
      return;
    }

    if (emptyEl) emptyEl.hidden = true;

    listEl.innerHTML = filtered
      .map(
        (pub, idx) => `
        <li class="pub-item spotlight-card" data-reveal style="--reveal-delay: ${idx * 85}ms">
          <div class="pub-year">${escapeHtml(pub.year)}</div>
          <div>
            <h3 class="pub-title">
              ${
                pub.url
                  ? `<a href="${escapeHtml(pub.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.title)}</a>`
                  : escapeHtml(pub.title)
              }
            </h3>
            <p class="pub-authors">${highlightAuthor(pub.authors)}${
              pub.contributionNote
                ? `<br /><em>${escapeHtml(pub.contributionNote)}</em>`
                : ""
            }</p>
            <div class="pub-footer">
              <span class="pub-venue">${escapeHtml(pub.venue)}</span>
              <span class="pub-badge">${escapeHtml(pub.categoryLabel)}</span>
              ${
                pub.portalUrl
                  ? `<a class="pub-portal-link" href="${escapeHtml(pub.portalUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pub.portalLabel || "Web Portal")} ↗</a>`
                  : ""
              }
              ${(pub.tags || [])
                .map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`)
                .join("")}
            </div>
          </div>
        </li>`
      )
      .join("");
  }

  function setupPublicationsUI() {
    const controlsEl = document.getElementById("pub-controls");
    if (controlsEl && data.publications.length <= 4) {
      controlsEl.hidden = true;
    }

    updateFilterCounts();
    renderPublications();

    const tabs = document.querySelectorAll("#pub-filters .filter-tab");
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        currentFilter = tab.dataset.filter || "all";
        tabs.forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", String(active));
        });
        renderPublications();
        setupRevealObserver();
      });
    });

    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentQuery = e.target.value || "";
        renderPublications();
        setupRevealObserver();
      });
    }
  }

  /* ------------------------------------------------------------------
     3. Spotlight Cards, Scroll Progress, Scroll Reveals, Nav & Theme
     ------------------------------------------------------------------ */
  function setupSpotlightCards() {
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  }

  function setupScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    function update() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      bar.style.width = `${pct.toFixed(1)}%`;
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  let revealObserver = null;
  function setupRevealObserver() {
    const targets = document.querySelectorAll("[data-reveal]:not(.is-visible)");
    if (!targets.length) return;

    if (REDUCED_MOTION || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }

    targets.forEach((el) => revealObserver.observe(el));
  }

  function setupNavigationAndTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
      });
    }

    const menuBtn = document.getElementById("menu-toggle");
    const nav = document.getElementById("site-nav");
    if (menuBtn && nav) {
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("is-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });

      nav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
          nav.classList.remove("is-open");
          menuBtn.setAttribute("aria-expanded", "false");
        });
      });
    }

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".site-nav a");
    if ("IntersectionObserver" in window && sections.length && navLinks.length) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => observer.observe(sec));
    }
  }

  /* ------------------------------------------------------------------
     4. Ambient Hero PPI Network Canvas with Flowing Signal Pulses
     ------------------------------------------------------------------ */
  function setupHeroNetworkCanvas() {
    const canvas = document.getElementById("network-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes = [];
    let pointer = { x: -9999, y: -9999 };
    let rafId = null;

    function createNodes() {
      const count = Math.min(54, Math.max(26, Math.floor((width * height) / 20000)));
      const palette = ["#2dd4bf", "#38bdf8", "#a78bfa"];
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.34,
        vy: (Math.random() - 0.5) * 0.34,
        r: i % 7 === 0 ? 3.4 : 2.0,
        hub: i % 7 === 0,
        color: palette[i % palette.length],
        phase: Math.random() * Math.PI * 2
      }));
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      createNodes();
    }

    const hero = canvas.closest(".hero");
    if (hero) {
      hero.addEventListener("pointermove", (e) => {
        const rect = hero.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      });
      hero.addEventListener("pointerleave", () => {
        pointer.x = -9999;
        pointer.y = -9999;
      });
    }

    function drawFrame(ts) {
      const t = (ts || 0) * 0.001;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const edgeRgb = isDark ? [45, 212, 191] : [13, 148, 136];
      const maxDist = 152;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!REDUCED_MOTION) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;

          // Subtle pointer attraction
          const pdx = pointer.x - a.x;
          const pdy = pointer.y - a.y;
          const pdist = Math.hypot(pdx, pdy);
          if (pdist > 25 && pdist < 160) {
            a.x += (pdx / pdist) * 0.14;
            a.y += (pdy / pdist) * 0.14;
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.18 : 0.12);
            ctx.strokeStyle = `rgba(${edgeRgb[0]}, ${edgeRgb[1]}, ${edgeRgb[2]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.hub || b.hub ? 1.15 : 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();

            // Traveling signal packet along hub connections
            if (!REDUCED_MOTION && (a.hub || b.hub) && dist > 55) {
              const p = (t * 0.45 + (i + j) * 0.17) % 1;
              const px = a.x + dx * p;
              const py = a.y + dy * p;
              ctx.fillStyle = isDark
                ? `rgba(56, 189, 248, ${(alpha * 2.8).toFixed(3)})`
                : `rgba(2, 132, 199, ${(alpha * 2.4).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, 1.5, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const pulse = n.hub ? 1 + Math.sin(t * 2.4 + n.phase) * 0.25 : 1;
        ctx.globalAlpha = isDark ? (n.hub ? 0.8 : 0.45) : n.hub ? 0.6 : 0.32;
        ctx.fillStyle = n.color;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      if (!REDUCED_MOTION) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    resize();
    rafId = window.requestAnimationFrame(drawFrame);

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (rafId) cancelAnimationFrame(rafId);
        resize();
        rafId = window.requestAnimationFrame(drawFrame);
      }, 150);
    });
  }

  /* ------------------------------------------------------------------
     5. Interactive 4-Mode Multi-Omics BioVisualizer
        Modes: singlecell | proteomics | genomics | labloop
     ------------------------------------------------------------------ */
  function setupBioVisualizer() {
    const canvas = document.getElementById("bio-visualizer");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const captionEl = document.getElementById("viz-caption");
    const sublabelEl = document.getElementById("viz-sublabel");
    const figureViewEl = document.getElementById("viz-figure-view");
    const figureImgEl = document.getElementById("viz-figure-img");
    const figureTagEl = document.getElementById("viz-figure-tag");
    const figureLinkEl = document.getElementById("viz-figure-link");
    const tabs = Array.from(document.querySelectorAll(".viz-tab"));

    const MODES = {
      singlecell: {
        caption: "Single-Cell Manifold (UMAP)",
        sublabel: "scRNA-seq · Spatial"
      },
      proteomics: {
        caption: "Proteomics Interactome (PPI)",
        sublabel: "Mass Spec · Complexes"
      },
      genomics: {
        caption: "Genomics & Sequence Helix",
        sublabel: "DNA · AI Motif Scan"
      },
      labloop: {
        caption: "Lab-in-the-Loop AI Cycle",
        sublabel: "Closed-Loop Discovery"
      },
      ecoliportal: {
        caption: "E. coli Essentialome GI Atlas",
        sublabel: "Nat. Protoc. 2027 (Sub.) · ecoliessportal",
        image: "assets/portal-ecoli-ess.jpg",
        alt: "DAmP-based atlas of essentialome genetic interactions in Escherichia coli revealing pathway dependencies (Nature Protocols, Submitted 2027)",
        tag: "23,502 Concordant GIs · 301 Essential Genes · ecoliessportal",
        url: "https://babulab-uofr.shinyapps.io/ecoliessportal/"
      },
      yeastportal: {
        caption: "Yeast Mitochondrial Interactome",
        sublabel: "Nat. Commun. 2026 · yeastportaldb",
        image: "assets/portal-yeast-mito.jpg",
        alt: "Yeast mitochondrial AP-MS and CF-MS protein interaction landscape and sub-compartment map (Nature Communications 2026)",
        tag: "13,716 mtPPIs · 556 Complexes · yeastportaldb",
        url: "https://babulab-uofr.shinyapps.io/yeastportaldb/"
      },
      scov2portal: {
        caption: "SARS-CoV-2–Human Interactome",
        sublabel: "Nat. Commun. 2025 · scov2db",
        image: "assets/portal-scov2-ppi.jpg",
        alt: "Ancestral and variant SARS-CoV-2 to human AP-MS and CF-MS protein interaction network landscape (Nature Communications 2025)",
        tag: "6,097 Virus–Host PPIs · scov2db",
        url: "https://babulab-uofr.shinyapps.io/scov2db/"
      }
    };

    const MODE_ORDER = ["ecoliportal", "yeastportal", "scov2portal", "singlecell", "proteomics", "genomics", "labloop"];
    let activeMode = "ecoliportal";
    let userLocked = false;
    let width = 0;
    let height = 0;

    // Seeded pseudo-random generator for clean, reproducible scientific layouts
    function mulberry32(seed) {
      let a = seed >>> 0;
      return function () {
        a |= 0;
        a = (a + 0x6d2b79f5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    const rand = mulberry32(4201);

    // Precompute Single-Cell UMAP clusters (normalized [0..1] coordinates)
    const clusters = [
      { label: "Neurons", cx: 0.24, cy: 0.34, rx: 0.11, ry: 0.12, color: "#2dd4bf", count: 42 },
      { label: "Microglia", cx: 0.72, cy: 0.29, rx: 0.1, ry: 0.11, color: "#38bdf8", count: 36 },
      { label: "Astrocytes", cx: 0.36, cy: 0.73, rx: 0.12, ry: 0.1, color: "#a78bfa", count: 36 },
      { label: "Mito-Stressed", cx: 0.76, cy: 0.7, rx: 0.1, ry: 0.11, color: "#fbbf24", count: 34 }
    ];

    const scCells = [];
    clusters.forEach((c) => {
      for (let i = 0; i < c.count; i++) {
        // Box-Muller Gaussian scatter
        const u1 = Math.max(0.0001, rand());
        const u2 = rand();
        const mag = Math.sqrt(-2 * Math.log(u1)) * 0.42;
        const ang = 2 * Math.PI * u2;
        scCells.push({
          bx: c.cx + Math.cos(ang) * mag * c.rx,
          by: c.cy + Math.sin(ang) * mag * c.ry,
          color: c.color,
          r: 1.7 + rand() * 2.1,
          phase: rand() * Math.PI * 2,
          speed: 0.7 + rand() * 0.9
        });
      }
    });

    // Precompute Proteomics PPI complexes
    const ppiHubs = [
      { label: "Mito-Complex", x: 0.27, y: 0.46, color: "#2dd4bf", spokes: 9 },
      { label: "OXPHOS Hub", x: 0.56, y: 0.28, color: "#38bdf8", spokes: 8 },
      { label: "Neuro-PPI", x: 0.74, y: 0.66, color: "#a78bfa", spokes: 9 }
    ];

    const ppiNodes = [];
    const ppiEdges = [];
    ppiHubs.forEach((h, hi) => {
      const hubIdx = ppiNodes.length;
      ppiNodes.push({
        bx: h.x,
        by: h.y,
        r: 7.5,
        color: h.color,
        hub: true,
        label: h.label,
        phase: hi * 1.9
      });
      for (let s = 0; s < h.spokes; s++) {
        const ang = (s / h.spokes) * Math.PI * 2 + hi * 0.4;
        const radX = 0.085 + rand() * 0.055;
        const radY = 0.12 + rand() * 0.065;
        const idx = ppiNodes.length;
        ppiNodes.push({
          bx: h.x + Math.cos(ang) * radX,
          by: h.y + Math.sin(ang) * radY,
          r: 2.8 + rand() * 1.6,
          color: h.color,
          hub: false,
          phase: rand() * Math.PI * 2
        });
        ppiEdges.push([hubIdx, idx, h.color]);
        if (s > 0 && rand() > 0.45) {
          ppiEdges.push([idx, idx - 1, h.color]);
        }
      }
    });
    // Cross-complex bridges
    const hubIndices = ppiNodes
      .map((n, idx) => (n.hub ? idx : -1))
      .filter((idx) => idx >= 0);
    ppiEdges.push([hubIndices[0], hubIndices[1], "#38bdf8"]);
    ppiEdges.push([hubIndices[1], hubIndices[2], "#a78bfa"]);
    ppiEdges.push([hubIndices[0], hubIndices[2], "#2dd4bf"]);

    function setMode(mode) {
      if (!MODES[mode]) return;
      activeMode = mode;
      const spec = MODES[mode];
      if (captionEl) captionEl.textContent = spec.caption;
      if (sublabelEl) sublabelEl.textContent = spec.sublabel;

      const isImageMode = Boolean(spec.image);
      if (figureViewEl && figureImgEl) {
        if (isImageMode) {
          figureImgEl.src = spec.image;
          figureImgEl.alt = spec.alt || spec.caption;
          if (figureTagEl) figureTagEl.textContent = spec.tag || "";
          if (figureLinkEl && spec.url) figureLinkEl.href = spec.url;
          figureViewEl.hidden = false;
          canvas.hidden = true;
        } else {
          figureViewEl.hidden = true;
          canvas.hidden = false;
          resize();
        }
      }

      tabs.forEach((btn) => {
        const isActive = btn.dataset.mode === mode;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => {
        userLocked = true;
        setMode(btn.dataset.mode);
      });
    });

    if (!REDUCED_MOTION) {
      setInterval(() => {
        if (userLocked) return;
        const nextIdx = (MODE_ORDER.indexOf(activeMode) + 1) % MODE_ORDER.length;
        setMode(MODE_ORDER[nextIdx]);
      }, 6500);
    }

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawPillLabel(text, x, y, color, isDark) {
      ctx.font = '600 10px "JetBrains Mono", monospace';
      const padX = 7;
      const w = ctx.measureText(text).width + padX * 2;
      const h = 18;
      ctx.fillStyle = isDark ? "rgba(7, 13, 27, 0.82)" : "rgba(255, 255, 255, 0.88)";
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x - w / 2, y - h / 2, w, h, 9);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = isDark ? "#f8fafc" : "#0f172a";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(text, x, y + 0.5);
    }

    function drawSingleCell(t, isDark) {
      // Subtle coordinate axes in bottom-left
      const axX = 18;
      const axY = height - 16;
      ctx.strokeStyle = isDark ? "rgba(148, 163, 184, 0.35)" : "rgba(15, 23, 42, 0.25)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(axX, axY - 26);
      ctx.lineTo(axX, axY);
      ctx.lineTo(axX + 34, axY);
      ctx.stroke();
      ctx.font = '500 9px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? "rgba(148, 163, 184, 0.7)" : "rgba(51, 65, 85, 0.7)";
      ctx.textAlign = "left";
      ctx.fillText("UMAP 1", axX + 38, axY + 1);
      ctx.fillText("UMAP 2", axX - 2, axY - 31);

      // Trajectory manifold curve connecting clusters
      const p0 = [clusters[0].cx * width, clusters[0].cy * height];
      const p1 = [clusters[2].cx * width, clusters[2].cy * height];
      const p2 = [clusters[1].cx * width, clusters[1].cy * height];
      const p3 = [clusters[3].cx * width, clusters[3].cy * height];

      ctx.save();
      ctx.setLineDash([4, 5]);
      ctx.lineDashOffset = -t * 16;
      ctx.strokeStyle = isDark ? "rgba(248, 250, 252, 0.22)" : "rgba(15, 23, 42, 0.2)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(p0[0], p0[1]);
      ctx.bezierCurveTo(p1[0], p1[1], p2[0], p2[1], p3[0], p3[1]);
      ctx.stroke();
      ctx.restore();

      // Cluster soft halos
      clusters.forEach((c, idx) => {
        const cx = c.cx * width;
        const cy = c.cy * height;
        const rad = Math.min(width, height) * (0.2 + Math.sin(t * 1.4 + idx) * 0.015);
        const grad = ctx.createRadialGradient(cx, cy, 2, cx, cy, rad);
        grad.addColorStop(0, `${c.color}28`);
        grad.addColorStop(1, `${c.color}00`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, rad, 0, Math.PI * 2);
        ctx.fill();
      });

      // Individual cells
      scCells.forEach((cell) => {
        const dx = Math.cos(t * cell.speed + cell.phase) * 3.5;
        const dy = Math.sin(t * cell.speed * 0.9 + cell.phase) * 3.5;
        const x = cell.bx * width + dx;
        const y = cell.by * height + dy;
        ctx.fillStyle = cell.color;
        ctx.globalAlpha = 0.55 + Math.sin(t * 2 + cell.phase) * 0.28;
        ctx.beginPath();
        ctx.arc(x, y, cell.r, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1;

      // Trajectory pseudotime pulse
      const u = (t * 0.22) % 1;
      const omt = 1 - u;
      const tx =
        omt * omt * omt * p0[0] +
        3 * omt * omt * u * p1[0] +
        3 * omt * u * u * p2[0] +
        u * u * u * p3[0];
      const ty =
        omt * omt * omt * p0[1] +
        3 * omt * omt * u * p1[1] +
        3 * omt * u * u * p2[1] +
        u * u * u * p3[1];
      ctx.fillStyle = "#ffffff";
      ctx.shadowColor = "#2dd4bf";
      ctx.shadowBlur = 12;
      ctx.beginPath();
      ctx.arc(tx, ty, 3.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.shadowBlur = 0;

      // Cluster labels
      clusters.forEach((c) => {
        drawPillLabel(c.label, c.cx * width, c.cy * height, c.color, isDark);
      });
    }

    function drawProteomics(t, isDark) {
      const coords = ppiNodes.map((n) => ({
        ...n,
        x: n.bx * width + Math.cos(t * (n.hub ? 0.6 : 1.1) + n.phase) * (n.hub ? 2.5 : 4.2),
        y: n.by * height + Math.sin(t * (n.hub ? 0.7 : 1.0) + n.phase) * (n.hub ? 2.5 : 4.2)
      }));

      // Edges + interaction pulses
      ppiEdges.forEach(([i, j, color], ei) => {
        const a = coords[i];
        const b = coords[j];
        const isBridge = a.hub && b.hub;
        ctx.strokeStyle = isBridge
          ? isDark
            ? "rgba(248, 250, 252, 0.32)"
            : "rgba(15, 23, 42, 0.25)"
          : `${color}55`;
        ctx.lineWidth = isBridge ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.stroke();

        // Flowing interaction packet
        const p = (t * (isBridge ? 0.45 : 0.6) + ei * 0.13) % 1;
        const px = a.x + (b.x - a.x) * p;
        const py = a.y + (b.y - a.y) * p;
        ctx.fillStyle = isBridge ? "#ffffff" : color;
        ctx.beginPath();
        ctx.arc(px, py, isBridge ? 2.4 : 1.6, 0, Math.PI * 2);
        ctx.fill();
      });

      // Nodes
      coords.forEach((n) => {
        if (n.hub) {
          const ringR = n.r + 5 + Math.sin(t * 2.6 + n.phase) * 2.5;
          ctx.strokeStyle = `${n.color}66`;
          ctx.lineWidth = 1.3;
          ctx.beginPath();
          ctx.arc(n.x, n.y, ringR, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = n.color;
        ctx.shadowColor = n.color;
        ctx.shadowBlur = n.hub ? 14 : 6;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;

        if (n.hub && n.label) {
          drawPillLabel(n.label, n.x, n.y - 20, n.color, isDark);
        }
      });
    }

    function drawGenomics(t, isDark) {
      const pairs = 22;
      const padX = 28;
      const spanX = width - padX * 2;
      const cy = height * 0.52;
      const amp = height * 0.28;
      const scanX = padX + ((t * 0.24) % 1) * spanX;
      const baseColors = [
        ["#2dd4bf", "#38bdf8"],
        ["#a78bfa", "#fbbf24"]
      ];

      // Vertical AI motif scanner beam
      const beamGrad = ctx.createLinearGradient(scanX - 28, 0, scanX + 28, 0);
      beamGrad.addColorStop(0, "rgba(45, 212, 191, 0)");
      beamGrad.addColorStop(0.5, isDark ? "rgba(45, 212, 191, 0.24)" : "rgba(13, 148, 136, 0.16)");
      beamGrad.addColorStop(1, "rgba(45, 212, 191, 0)");
      ctx.fillStyle = beamGrad;
      ctx.fillRect(scanX - 28, 16, 56, height - 32);

      ctx.strokeStyle = "rgba(45, 212, 191, 0.6)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(scanX, 22);
      ctx.lineTo(scanX, height - 22);
      ctx.stroke();

      const strandA = [];
      const strandB = [];

      for (let i = 0; i < pairs; i++) {
        const frac = i / (pairs - 1);
        const x = padX + frac * spanX;
        const phase = frac * Math.PI * 3.4 - t * 2.1;
        const y1 = cy + Math.sin(phase) * amp;
        const y2 = cy + Math.sin(phase + Math.PI) * amp;
        const z1 = Math.cos(phase);
        const z2 = Math.cos(phase + Math.PI);
        const pairCol = baseColors[i % 2];
        const nearScan = Math.abs(x - scanX) < 26;

        strandA.push({ x, y: y1, z: z1 });
        strandB.push({ x, y: y2, z: z2 });

        // Base-pair rung
        const midY = (y1 + y2) / 2;
        ctx.lineWidth = nearScan ? 2.4 : 1.5;
        ctx.globalAlpha = nearScan ? 0.95 : 0.45 + Math.abs(z1) * 0.35;

        ctx.strokeStyle = pairCol[0];
        ctx.beginPath();
        ctx.moveTo(x, y1);
        ctx.lineTo(x, midY);
        ctx.stroke();

        ctx.strokeStyle = pairCol[1];
        ctx.beginPath();
        ctx.moveTo(x, midY);
        ctx.lineTo(x, y2);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // Twin backbones
      [
        { pts: strandA, color: "#2dd4bf" },
        { pts: strandB, color: "#38bdf8" }
      ].forEach(({ pts, color }) => {
        ctx.strokeStyle = color;
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.stroke();

        pts.forEach((pt) => {
          const depth = (pt.z + 1) * 0.5;
          ctx.fillStyle = color;
          ctx.globalAlpha = 0.35 + depth * 0.65;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.2 + depth * 2.6, 0, Math.PI * 2);
          ctx.fill();
        });
      });
      ctx.globalAlpha = 1;

      drawPillLabel("AI Motif Scan · ATGC", Math.min(width - 78, Math.max(78, scanX)), 22, "#2dd4bf", isDark);
    }

    function drawLabLoop(t, isDark) {
      const cx = width / 2;
      const cy = height / 2;
      const rx = Math.min(width * 0.34, 136);
      const ry = Math.min(height * 0.32, 74);

      // Orbital closed-loop path
      ctx.strokeStyle = isDark ? "rgba(45, 212, 191, 0.25)" : "rgba(13, 148, 136, 0.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();

      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.lineDashOffset = -t * 32;
      ctx.strokeStyle = "#38bdf8";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      // Center core
      const coreR = 20 + Math.sin(t * 2.4) * 2.5;
      const coreGrad = ctx.createRadialGradient(cx, cy, 2, cx, cy, coreR + 14);
      coreGrad.addColorStop(0, "rgba(45, 212, 191, 0.34)");
      coreGrad.addColorStop(1, "rgba(45, 212, 191, 0)");
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR + 14, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '700 9.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? "#2dd4bf" : "#0d9488";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("LAB-IN-LOOP", cx, cy - 5);
      ctx.font = '500 8.5px "JetBrains Mono", monospace';
      ctx.fillStyle = isDark ? "#94a3b8" : "#475569";
      ctx.fillText("ITERATIVE AI", cx, cy + 8);

      // Orbiting data packets
      for (let p = 0; p < 3; p++) {
        const ang = t * 1.15 + (p * Math.PI * 2) / 3;
        const px = cx + Math.cos(ang) * rx;
        const py = cy + Math.sin(ang) * ry;
        ctx.fillStyle = p === 0 ? "#2dd4bf" : p === 1 ? "#38bdf8" : "#a78bfa";
        ctx.shadowColor = ctx.fillStyle;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(px, py, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      // 4 Stage Stations
      const stages = [
        { label: "Multi-Omics Data", ang: -Math.PI / 2, color: "#2dd4bf" },
        { label: "Agentic AI & KG", ang: 0, color: "#38bdf8" },
        { label: "Target Discovery", ang: Math.PI / 2, color: "#a78bfa" },
        { label: "Wet-Lab Validation", ang: Math.PI, color: "#fbbf24" }
      ];

      stages.forEach((s) => {
        const sx = cx + Math.cos(s.ang) * rx;
        const sy = cy + Math.sin(s.ang) * ry;
        drawPillLabel(s.label, sx, sy, s.color, isDark);
      });
    }

    function render(ts) {
      const t = REDUCED_MOTION ? 1.2 : (ts || 0) * 0.001;
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      if (!MODES[activeMode]?.image) {
        ctx.clearRect(0, 0, width, height);

        if (activeMode === "singlecell") drawSingleCell(t, isDark);
        else if (activeMode === "proteomics") drawProteomics(t, isDark);
        else if (activeMode === "genomics") drawGenomics(t, isDark);
        else drawLabLoop(t, isDark);
      }

      if (!REDUCED_MOTION) {
        window.requestAnimationFrame(render);
      }
    }

    resize();
    setMode(activeMode);
    window.requestAnimationFrame(render);

    // Re-render once on click/theme change if reduced motion is active
    if (REDUCED_MOTION) {
      tabs.forEach((btn) => btn.addEventListener("click", () => render(1200)));
      const themeBtn = document.getElementById("theme-toggle");
      if (themeBtn) themeBtn.addEventListener("click", () => setTimeout(() => render(1200), 20));
    }

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        resize();
        if (REDUCED_MOTION) render(1200);
      }, 150);
    });
  }

  /* ------------------------------------------------------------------
     6. Live GitHub Activity & Commit Heatmap
     ------------------------------------------------------------------ */
  function setupGitHubHeatmap() {
    const gridEl = document.getElementById("gh-grid");
    const monthsEl = document.getElementById("gh-months");
    const tooltipEl = document.getElementById("gh-tooltip");
    const totalEl = document.getElementById("gh-total-count");
    const repoEl = document.getElementById("gh-repo-count");
    const activeDaysEl = document.getElementById("gh-active-days");
    const streakEl = document.getElementById("gh-longest-streak");
    const noteEl = document.getElementById("gh-sync-note");
    if (!gridEl || !monthsEl) return;

    const USERNAME = "BioStoicStician";
    const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

    function formatDate(iso) {
      const [y, m, d] = iso.split("-").map(Number);
      return `${MONTHS[(m || 1) - 1]} ${d}, ${y}`;
    }

    function normalizeWeeksFromFlat(contributions) {
      if (!Array.isArray(contributions) || !contributions.length) return [];
      const sorted = contributions.slice().sort((a, b) => a.date.localeCompare(b.date));
      const weeks = [];
      let week = [];
      // Pad first week to Sunday (0)
      const firstDow = new Date(`${sorted[0].date}T00:00:00Z`).getUTCDay();
      for (let i = 0; i < firstDow; i++) {
        week.push(null);
      }
      sorted.forEach((item) => {
        week.push({ date: item.date, count: item.count, level: item.level });
        if (week.length === 7) {
          weeks.push(week);
          week = [];
        }
      });
      if (week.length) {
        while (week.length < 7) week.push(null);
        weeks.push(week);
      }
      return weeks.slice(-53);
    }

    function computeStats(weeks) {
      let total = 0;
      let activeDays = 0;
      let longestStreak = 0;
      let currentStreak = 0;
      weeks.forEach((w) => {
        w.forEach((day) => {
          if (!day) return;
          total += day.count;
          if (day.count > 0) {
            activeDays += 1;
            currentStreak += 1;
            if (currentStreak > longestStreak) longestStreak = currentStreak;
          } else {
            currentStreak = 0;
          }
        });
      });
      return { total, activeDays, longestStreak };
    }

    function renderHeatmap(weeks, publicRepos, sourceLabel) {
      if (!weeks || !weeks.length) return;
      const stats = computeStats(weeks);
      if (totalEl) totalEl.textContent = String(stats.total);
      if (activeDaysEl) activeDaysEl.textContent = String(stats.activeDays);
      if (streakEl) streakEl.textContent = `${stats.longestStreak}d`;
      if (repoEl && typeof publicRepos === "number") {
        repoEl.textContent = String(publicRepos);
      }
      if (noteEl && sourceLabel) {
        noteEl.textContent = sourceLabel;
      }

      // Render aligned month headers
      monthsEl.style.gridTemplateColumns = `32px repeat(${weeks.length}, 14px)`;
      let lastMonth = -1;
      const monthCells = ['<span></span>'];
      weeks.forEach((w, wi) => {
        const firstDay = w.find(Boolean);
        let label = "";
        if (firstDay) {
          const m = Number(firstDay.date.split("-")[1]) - 1;
          if (m !== lastMonth && (wi > 0 || Number(firstDay.date.split("-")[2]) <= 7)) {
            label = MONTHS[m];
            lastMonth = m;
          }
        }
        monthCells.push(`<span class="gh-month-label">${label}</span>`);
      });
      monthsEl.innerHTML = monthCells.join("");

      // Render 7 x N cells
      const frag = document.createDocumentFragment();
      weeks.forEach((w) => {
        for (let r = 0; r < 7; r++) {
          const day = w[r];
          const cell = document.createElement("button");
          cell.type = "button";
          if (!day) {
            cell.className = "gh-cell gh-l0";
            cell.disabled = true;
            cell.style.opacity = "0";
            cell.style.pointerEvents = "none";
          } else {
            const lvl = Math.min(4, Math.max(0, Number(day.level) || 0));
            const label = `${day.count} contribution${day.count === 1 ? "" : "s"} on ${formatDate(day.date)}`;
            cell.className = `gh-cell gh-l${lvl}`;
            cell.setAttribute("aria-label", label);
            cell.dataset.tip = label;
          }
          frag.appendChild(cell);
        }
      });
      gridEl.innerHTML = "";
      gridEl.appendChild(frag);
    }

    function showTooltip(target) {
      if (!tooltipEl || !target || !target.dataset || !target.dataset.tip) return;
      const shell = gridEl.closest(".gh-heatmap-shell");
      if (!shell) return;
      const shellRect = shell.getBoundingClientRect();
      const cellRect = target.getBoundingClientRect();
      tooltipEl.textContent = target.dataset.tip;
      tooltipEl.hidden = false;
      const center = cellRect.left - shellRect.left + cellRect.width / 2;
      const clamped = Math.max(96, Math.min(shellRect.width - 96, center));
      tooltipEl.style.left = `${clamped}px`;
      tooltipEl.style.top = `${cellRect.top - shellRect.top - 36}px`;
    }

    gridEl.addEventListener("pointerover", (e) => {
      const cell = e.target.closest && e.target.closest(".gh-cell");
      if (cell && cell.dataset.tip) showTooltip(cell);
    });
    gridEl.addEventListener("focusin", (e) => {
      const cell = e.target.closest && e.target.closest(".gh-cell");
      if (cell && cell.dataset.tip) showTooltip(cell);
    });
    gridEl.addEventListener("pointerleave", () => {
      if (tooltipEl) tooltipEl.hidden = true;
    });
    gridEl.addEventListener("focusout", () => {
      if (tooltipEl) tooltipEl.hidden = true;
    });

    let latestRepoCount = null;

    // 1. Instant local snapshot (auto-refreshed daily by GitHub Actions)
    fetch("data/github-contributions.json")
      .then((res) => (res.ok ? res.json() : null))
      .then((snap) => {
        if (!snap || !Array.isArray(snap.weeks)) return;
        latestRepoCount = snap.publicRepos;
        renderHeatmap(
          snap.weeks,
          snap.publicRepos,
          `Synced from GitHub · @${USERNAME}`
        );
      })
      .catch(() => {});

    // 2. Live refresh from public GitHub APIs in browser
    Promise.allSettled([
      fetch(`https://github-contributions-api.jogruber.de/v4/${USERNAME}?y=last`).then((r) =>
        r.ok ? r.json() : null
      ),
      fetch(`https://api.github.com/users/${USERNAME}`).then((r) => (r.ok ? r.json() : null))
    ]).then(([contribRes, userRes]) => {
      if (userRes.status === "fulfilled" && userRes.value && typeof userRes.value.public_repos === "number") {
        latestRepoCount = userRes.value.public_repos;
        if (repoEl) repoEl.textContent = String(latestRepoCount);
      }
      if (
        contribRes.status === "fulfilled" &&
        contribRes.value &&
        Array.isArray(contribRes.value.contributions) &&
        contribRes.value.contributions.length
      ) {
        const weeks = normalizeWeeksFromFlat(contribRes.value.contributions);
        renderHeatmap(weeks, latestRepoCount, `Live GitHub activity · @${USERNAME}`);
      }
    });
  }

  /* ======================================================================
     Tools, Pipelines, Workflows & Analyses — curated repository dashboard
     Data source: data/repositories.json, inlined into #repositories-data by
     tools/sync_repositories.py. GitHub supplies live stars / languages /
     update dates on top, with a cache and a fallback to the curated values.
     ====================================================================== */
  function setupRepositoryDashboard() {
    const gridEl = document.getElementById("repo-grid");
    const configEl = document.getElementById("repositories-data");
    if (!gridEl || !configEl) return;

    let config;
    try {
      config = JSON.parse(configEl.textContent);
    } catch (err) {
      return;
    }
    const repos = Array.isArray(config.repositories) ? config.repositories : [];
    if (!repos.length) return;

    const USER = config.githubUser || "BioStoicStician";
    const CACHE_KEY = "repo-meta-cache-v1";
    const CACHE_TTL = 6 * 60 * 60 * 1000; // 6 hours
    const INITIAL_VISIBLE = 6;

    const LANG_COLORS = {
      Python: "#3572a5",
      JavaScript: "#f1e05a",
      MATLAB: "#e16737",
      HTML: "#e34c26",
      R: "#198ce7",
      "Jupyter Notebook": "#da5b0b",
      Kotlin: "#a97bff",
      Java: "#b07219"
    };

    const categories = (config.categories || []).filter((c) => c.id !== "all");
    const categoryLabel = {};
    const categoryShort = {};
    categories.forEach((c) => {
      categoryLabel[c.id] = c.label;
      categoryShort[c.id] = c.short || c.label;
    });

    const filtersEl = document.getElementById("repo-filters");
    const countEl = document.getElementById("repo-count");
    const emptyEl = document.getElementById("repo-empty");
    const moreEl = document.getElementById("repo-more");

    const state = { filter: "all", expanded: false };
    // Live metadata keyed by repository name; starts empty and is filled by GitHub.
    const live = {};

    /* ---------- filter tabs ---------- */
    function renderFilters() {
      if (!filtersEl) return;
      const tabs = [{ id: "all", label: "All" }].concat(
        categories.map((c) => ({ id: c.id, label: c.label }))
      );
      filtersEl.innerHTML = tabs
        .map(
          (tab) => `
          <button
            class="filter-tab${tab.id === state.filter ? " is-active" : ""}"
            type="button"
            role="tab"
            aria-selected="${tab.id === state.filter ? "true" : "false"}"
            data-filter="${escapeHtml(tab.id)}"
          >${escapeHtml(tab.label)}</button>`
        )
        .join("");
    }

    /* ---------- helpers ---------- */
    function displayName(repo) {
      return repo.displayName || repo.name;
    }

    function metaFor(repo) {
      const extra = live[repo.name] || {};
      return {
        language: extra.language || repo.language,
        stars: typeof extra.stars === "number" ? extra.stars : repo.stars || 0,
        updated: extra.updated || repo.updated,
        archived: typeof extra.archived === "boolean" ? extra.archived : !!repo.archived,
        missing: extra.missing === true
      };
    }

    function formatUpdated(iso) {
      if (!iso) return "";
      const date = new Date(iso);
      if (Number.isNaN(date.getTime())) return "";
      return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
    }

    function matches(repo) {
      return state.filter === "all" || repo.category === state.filter;
    }

    /* ---------- card ---------- */
    function cardHtml(repo, idx) {
      const meta = metaFor(repo);
      const color = LANG_COLORS[meta.language] || "var(--text-muted)";
      const updated = formatUpdated(meta.updated);

      const badges = [
        `<span class="repo-badge repo-badge-cat">${escapeHtml(categoryShort[repo.category] || repo.category)}</span>`,
        `<span class="repo-badge repo-badge-type">${escapeHtml(repo.type)}</span>`
      ];
      if (meta.archived) badges.push(`<span class="repo-badge repo-badge-archived">Archived</span>`);

      const topics = (repo.topics || [])
        .map((t) => `<span class="tag">${escapeHtml(t)}</span>`)
        .join("");

      const stats = [
        `<span class="repo-stat repo-lang"><span class="repo-lang-dot" style="background:${color}" aria-hidden="true"></span>${escapeHtml(meta.language || "—")}</span>`
      ];
      if (meta.stars > 0) {
        stats.push(
          `<span class="repo-stat" title="GitHub stars"><span aria-hidden="true">★</span> ${meta.stars}</span>`
        );
      }
      if (updated) {
        stats.push(`<span class="repo-stat">Updated ${escapeHtml(updated)}</span>`);
      }

      const publication = repo.publication
        ? `<a class="repo-pub" href="${escapeHtml(repo.publication.url || "#")}" target="_blank" rel="noopener noreferrer">
             <span class="repo-pub-tag">${repo.publication.doi ? "DOI" : "Paper"}</span>
             <span class="repo-pub-label">${escapeHtml(repo.publication.label)}</span>
           </a>`
        : "";

      const live_link = repo.liveUrl
        ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(repo.liveUrl)}" target="_blank" rel="noopener noreferrer">Live ↗</a>`
        : repo.docsUrl
        ? `<a class="btn btn-secondary btn-sm" href="${escapeHtml(repo.docsUrl)}" target="_blank" rel="noopener noreferrer">Docs ↗</a>`
        : "";

      return `
        <article class="repo-card spotlight-card" data-reveal style="--reveal-delay: ${Math.min(idx, 8) * 55}ms">
          <div class="repo-card-head">
            <svg class="repo-gh-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path fill="currentColor" d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 0 1 2-.27c.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"></path>
            </svg>
            <h3 class="repo-name">${escapeHtml(displayName(repo))}</h3>
          </div>

          <div class="repo-badges">${badges.join("")}</div>

          <p class="repo-desc">${escapeHtml(repo.description)}</p>

          <div class="tag-row repo-topics">${topics}</div>

          ${publication}

          <div class="repo-card-foot">
            <div class="repo-stats">${stats.join("")}</div>
            <div class="repo-actions">
              <a class="btn btn-primary btn-sm" href="${escapeHtml(repo.url)}" target="_blank" rel="noopener noreferrer">Repository ↗</a>
              ${live_link}
            </div>
          </div>
        </article>`;
    }

    /* ---------- render ---------- */
    function render() {
      const filtered = repos.filter(matches);
      const isFiltering = state.filter !== "all";
      const visible = state.expanded ? filtered : filtered.slice(0, INITIAL_VISIBLE);

      gridEl.innerHTML = visible.map(cardHtml).join("");
      if (emptyEl) emptyEl.hidden = filtered.length !== 0;

      if (countEl) {
        if (!filtered.length) {
          countEl.textContent = "";
        } else if (isFiltering) {
          countEl.textContent = `Showing ${visible.length} of ${filtered.length} matching ${
            filtered.length === 1 ? "project" : "projects"
          }`;
        } else {
          countEl.textContent = `Showing ${visible.length} of ${repos.length} curated projects`;
        }
      }

      if (moreEl) {
        const hidden = filtered.length - visible.length;
        moreEl.hidden = filtered.length <= INITIAL_VISIBLE;
        moreEl.textContent = state.expanded ? "Show Less" : `Show ${hidden} More`;
        moreEl.setAttribute("aria-expanded", state.expanded ? "true" : "false");
      }

      if (typeof setupSpotlightCards === "function") setupSpotlightCards();
      if (typeof setupRevealObserver === "function") setupRevealObserver();
    }

    /* ---------- events ---------- */
    if (filtersEl) {
      filtersEl.addEventListener("click", (e) => {
        const tab = e.target.closest("button[data-filter]");
        if (!tab) return;
        state.filter = tab.dataset.filter;
        state.expanded = false;
        filtersEl.querySelectorAll(".filter-tab").forEach((btn) => {
          const active = btn === tab;
          btn.classList.toggle("is-active", active);
          btn.setAttribute("aria-selected", active ? "true" : "false");
        });
        render();
      });
    }

    if (moreEl) {
      moreEl.addEventListener("click", () => {
        state.expanded = !state.expanded;
        render();
        if (!state.expanded) {
          const section = document.getElementById("tools");
          if (section) section.scrollIntoView({ behavior: REDUCED_MOTION ? "auto" : "smooth", block: "start" });
        }
      });
    }

    /* ---------- GitHub metadata, cached ---------- */
    function applyGitHubData(payload) {
      if (!payload || !Array.isArray(payload.repos)) return false;
      const byName = {};
      payload.repos.forEach((r) => {
        byName[String(r.name).toLowerCase()] = r;
      });
      let applied = 0;
      repos.forEach((repo) => {
        const found = byName[repo.name.toLowerCase()];
        if (!found) return;
        live[repo.name] = {
          language: found.language || repo.language,
          stars: found.stars,
          updated: found.updated,
          archived: found.archived
        };
        applied += 1;
      });
      if (!applied) return false;
      render();
      return true;
    }

    function readCache() {
      try {
        const raw = localStorage.getItem(CACHE_KEY);
        if (!raw) return null;
        const parsed = JSON.parse(raw);
        if (!parsed || Date.now() - parsed.time > CACHE_TTL) return null;
        return parsed;
      } catch (err) {
        return null;
      }
    }

    function writeCache(payload) {
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(payload));
      } catch (err) {
        /* storage full or blocked — the dashboard works without it */
      }
    }

    function refreshFromGitHub() {
      fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`)
        .then((r) => (r.ok ? r.json() : null))
        .then((list) => {
          if (!Array.isArray(list)) return;

          const payload = {
            time: Date.now(),
            repos: list.map((r) => ({
              name: r.name,
              language: r.language,
              stars: r.stargazers_count,
              updated: (r.pushed_at || r.updated_at || "").slice(0, 10),
              archived: !!r.archived
            }))
          };
          if (applyGitHubData(payload)) writeCache(payload);
        })
        .catch(() => {
          /* offline or rate-limited — curated values stay on screen */
        });
    }

    /* ---------- boot ---------- */
    renderFilters();
    const cached = readCache();
    if (!cached || !applyGitHubData(cached)) {
      render();
    }
    refreshFromGitHub();
  }

  /* Initialize */
  renderProfile();
  renderMarquee();
  renderAbout();
  renderResearchImpact();
  renderPillars();
  renderPortals();
  renderExperience();
  renderEducation();
  setupPublicationsUI();
  setupAIAgentModal();
  setupSpotlightCards();
  setupScrollProgress();
  setupRevealObserver();
  setupNavigationAndTheme();
  setupHeroNetworkCanvas();
  setupBioVisualizer();
  setupGitHubHeatmap();
  setupRepositoryDashboard();
})();

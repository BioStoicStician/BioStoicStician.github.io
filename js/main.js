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
     1. Populate Profile, Portals, Experience, etc.
     ------------------------------------------------------------------ */
  function renderProfile() {
    const footerYearEl = document.getElementById("footer-year");

    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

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
      "## Professional Experience",
      ...data.experience.map((exp) =>
        [
          `- **${exp.role}** — ${[exp.group.name, exp.department && exp.department.name, exp.institution, exp.location].filter(Boolean).join(", ")} (${exp.period})`,
          exp.supervisor && `  - Supervisor: ${exp.supervisor}`,
          `  - ${exp.summary}`,
          ...exp.contributions.map((c) =>
            `  - ${c.title}: ${c.text}${c.links ? ` (${c.links.map((l) => `${l.label}: ${l.url}`).join("; ")})` : ""}`
          )
        ].filter(Boolean).join("\n")
      ),
      "",
      "## Education",
      ...data.education.graduate.programs.map(
        (p) =>
          `- **${p.degree}** — ${data.education.graduate.institution}, ${data.education.graduate.location} (${p.period})`
      ),
      ...data.education.previous.map((p) => `- **${p.degree}** — ${p.focus}`),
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
            data.aboutMe.acknowledgements.text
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
                }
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
        experience: data.experience.map(({ logo, ...exp }) => exp),
        education: [
          ...data.education.graduate.programs.map(({ current, ...p }) => ({
            ...p,
            institution: data.education.graduate.institution,
            location: data.education.graduate.location
          })),
          ...data.education.previous.map(({ icon, ...p }) => p)
        ]
      },
      null,
      2
    );
  }

  function setupAIAgentModal() {
    const openBtns = document.querySelectorAll('[aria-controls="ai-agent-modal"]');
    let opener = null;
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
    fetch("llms.txt?v=20261225l")
      .then((r) => (r.ok ? r.text() : null))
      .then((txt) => {
        if (txt && txt.trim()) {
          cache.markdown = txt.trim();
          if (!modal.hidden && currentFormat === "markdown") renderFormat("markdown");
        }
      })
      .catch(() => {});

    fetch("profile.json?v=20261225l")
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
      // Opened from the mobile menu, the button is hidden again by now: return to the menu button.
      const target = opener && !opener.offsetParent ? document.getElementById("menu-toggle") : opener;
      if (target) target.focus();
    }

    openBtns.forEach((btn) =>
      btn.addEventListener("click", () => {
        opener = btn;
        openModal();
      })
    );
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
            >View Repository ↗</a>`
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

    const link = (label, url, cls) =>
      url
        ? `<a class="${cls}" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
        : escapeHtml(label);

    container.innerHTML = data.experience
      .map((item, idx) => {
        const { logo } = item;
        const logoImg = (theme) =>
          `<img class="xp-logo-${theme}" src="${escapeHtml(logo[theme])}" width="${logo.width}" height="${logo.height}" alt="" loading="lazy" decoding="async" />`;
        const affiliation = [item.group, item.department]
          .filter(Boolean)
          .map((unit) => `<span>${link(unit.name, unit.url, "xp-link")}</span>`)
          .join("");

        return `
          <li class="xp-item" data-reveal style="--reveal-delay: ${idx * 90}ms">
            <div class="xp-logo xp-logo-${escapeHtml(logo.shape)}">${logoImg("light")}${logoImg("dark")}</div>
            <div class="xp-main">
              <div class="xp-head">
                <div>
                  <h3 class="xp-institution">${link(item.institution, item.institutionUrl, "xp-institution-link")}</h3>
                  <p class="xp-role">${escapeHtml(item.role)}</p>
                  <p class="xp-meta">${affiliation}</p>
                  ${item.supervisor ? `<p class="xp-meta">Supervisor: ${escapeHtml(item.supervisor)}</p>` : ""}
                  <p class="xp-meta xp-location">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"></path><circle cx="12" cy="9.5" r="2.4"></circle></svg>
                    ${escapeHtml(item.location)}
                  </p>
                </div>
                <p class="xp-period">${escapeHtml(item.period)}</p>
              </div>
              <p class="xp-summary">${escapeHtml(item.summary)}</p>
              <button class="xp-toggle" type="button" aria-expanded="false" aria-controls="xp-panel-${idx}">
                <span class="xp-toggle-label">View contributions</span><span class="sr-only"> at ${escapeHtml(item.institution)}</span>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>
              </button>
              <div class="xp-panel" id="xp-panel-${idx}">
                <div class="xp-panel-inner">
                  <ul class="xp-contributions">
                    ${item.contributions
                      .map(
                        (c) => `
                    <li>
                      <h4>${escapeHtml(c.title)}</h4>
                      <p>${escapeHtml(c.text)}</p>
                      ${c.links ? `<p class="xp-links">${c.links.map((l) => link(l.label, l.url, "inline-link")).join("")}</p>` : ""}
                    </li>`
                      )
                      .join("")}
                  </ul>
                </div>
              </div>
            </div>
          </li>`;
      })
      .join("");

    container.addEventListener("click", (event) => {
      const toggle = event.target.closest(".xp-toggle");
      if (!toggle) return;
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      toggle.querySelector(".xp-toggle-label").textContent = open ? "Hide contributions" : "View contributions";
    });
  }

  function renderEducation() {
    const root = document.getElementById("education-content");
    if (!root) return;

    const { graduate, previous } = data.education;
    const icons = {
      code: '<path d="m18 16 4-4-4-4"></path><path d="m6 8-4 4 4 4"></path><path d="m14.5 4-5 16"></path>',
      activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"></path>'
    };
    const link = (label, url) =>
      url
        ? `<a class="edu-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(label)}</a>`
        : escapeHtml(label);
    const logoImg = (theme) =>
      `<img class="xp-logo-${theme}" src="${escapeHtml(graduate.logo[theme])}" width="${graduate.logo.width}" height="${graduate.logo.height}" alt="${escapeHtml(graduate.institution)} logo" loading="lazy" decoding="async" />`;

    root.innerHTML = `
      <article class="edu-card edu-featured" data-reveal>
        <header class="edu-head">
          <div class="edu-logo">${logoImg("light")}${logoImg("dark")}</div>
          <div>
            <h3 class="edu-institution">${link(graduate.institution, graduate.institutionUrl)}</h3>
            <p class="edu-units">${graduate.units.map((u) => `<span>${link(u.name, u.url)}</span>`).join(" ")}</p>
          </div>
          <p class="edu-location">${escapeHtml(graduate.location)}</p>
        </header>
        <ol class="edu-programs" role="list">
          ${graduate.programs
            .map(
              (p) => `
          <li class="${p.current ? "is-current" : ""}">
            <h4 class="edu-degree">${escapeHtml(p.degree)}</h4>
            <p class="edu-period">${escapeHtml(p.period)}</p>
          </li>`
            )
            .join("")}
        </ol>
      </article>
      <h3 class="edu-subheading" data-reveal>Previous Academic Training</h3>
      <div class="edu-previous">
        ${previous
          .map(
            (p) => `
        <article class="edu-card" data-reveal>
          <svg class="edu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[p.icon]}</svg>
          <h4 class="edu-degree">${escapeHtml(p.degree)}</h4>
          <p class="edu-focus">${escapeHtml(p.focus)}</p>
        </article>`
          )
          .join("")}
      </div>`;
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
              ${(pub.links || [])
                .map(
                  (link) =>
                    `<a class="pub-portal-link" href="${escapeHtml(link.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.label)} ↗</a>`
                )
                .join("")}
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
        window.setTheme(document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark");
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
     Introduction: one-time typewriter reveal
     The text stays laid out in full the whole time. Each text node is split
     into a visible part and a transparent remainder, so nothing reflows.
     ------------------------------------------------------------------ */
  function setupIntroTypewriter() {
    const root = document.documentElement;
    const box = document.getElementById("intro-text");
    const icons = document.getElementById("intro-icons");
    if (!box || !icons || REDUCED_MOTION) {
      root.classList.remove("intro-pending");
      return;
    }

    const TOTAL_MS = 11000;
    const paras = Array.from(box.querySelectorAll("p"));
    const parts = [];
    const steps = []; // one entry per character: { part, count, pause }
    paras.forEach((para, pi) => {
      const walker = document.createTreeWalker(para, NodeFilter.SHOW_TEXT);
      const nodes = [];
      while (walker.nextNode()) nodes.push(walker.currentNode);
      nodes.forEach((node) => {
        const part = { node, full: node.data, rest: document.createElement("span"), link: node.parentElement.closest("a") };
        part.rest.className = "intro-rest";
        parts.push(part);
        for (let i = 1; i <= part.full.length; i++) {
          const ch = part.full[i - 1];
          steps.push({ part, count: i, pause: ch === "." ? 300 : ch === "," ? 130 : 0 });
        }
      });
      if (pi < paras.length - 1) steps[steps.length - 1].pause = 520;
    });

    const pauses = steps.reduce((sum, s) => sum + s.pause, 0);
    const perChar = (TOTAL_MS - pauses) / steps.length;
    let clock = 0;
    steps.forEach((s) => {
      clock += perChar;
      s.at = clock;
      clock += s.pause;
    });

    parts.forEach((p) => {
      p.node.data = "";
      p.rest.textContent = p.full;
      p.node.after(p.rest);
      if (p.link) p.link.classList.add("is-untyped");
    });
    const cursor = document.createElement("span");
    cursor.className = "intro-cursor";
    cursor.setAttribute("aria-hidden", "true");
    box.appendChild(cursor);
    box.classList.add("is-typing");
    icons.classList.add("is-waiting");
    root.classList.remove("intro-pending");

    let shown = 0;
    let elapsed = 0;
    let last = null;
    let done = false;
    const range = document.createRange();

    function placeCursor() {
      const s = steps[Math.max(0, shown - 1)];
      const end = shown ? s.count : 0;
      if (end) {
        range.setStart(s.part.node, end - 1);
        range.setEnd(s.part.node, end);
      } else {
        range.setStart(s.part.rest.firstChild, 0);
        range.setEnd(s.part.rest.firstChild, 1);
      }
      const rects = range.getClientRects();
      const r = rects[rects.length - 1];
      if (!r) return;
      const b = box.getBoundingClientRect();
      cursor.style.height = `${r.height}px`;
      cursor.style.transform = `translate(${(end ? r.right : r.left) - b.left + 1}px, ${r.top - b.top}px)`;
    }

    function finish() {
      if (done) return;
      done = true;
      parts.forEach((p) => {
        p.node.data = p.full;
        p.rest.remove();
        if (p.link) p.link.classList.remove("is-untyped");
      });
      cursor.remove();
      box.classList.remove("is-typing");
      icons.classList.remove("is-waiting");
    }

    function frame(ts) {
      if (done) return;
      // A gap of a second or more means the tab was in the background: resume where it left off.
      if (last !== null) elapsed += ts - last < 1000 ? ts - last : 16;
      last = ts;
      const from = shown;
      while (shown < steps.length && steps[shown].at <= elapsed) shown++;
      if (shown !== from) {
        const touched = new Set(steps.slice(from, shown).map((s) => s.part));
        touched.forEach((p) => {
          const lastStep = steps.slice(from, shown).filter((s) => s.part === p).pop();
          p.node.data = p.full.slice(0, lastStep.count);
          p.rest.textContent = p.full.slice(lastStep.count);
          if (p.link) p.link.classList.remove("is-untyped");
        });
        cursor.classList.toggle("is-paused", steps[shown - 1].pause > 0);
      }
      placeCursor();
      if (shown === steps.length) {
        finish();
        return;
      }
      window.requestAnimationFrame(frame);
    }

    box.addEventListener("click", finish);
    box.addEventListener("focusin", finish);
    icons.addEventListener("focusin", finish);
    window.addEventListener("beforeprint", finish);

    // Start once the web fonts are in, so the font swap cannot move text mid-animation.
    const start = () => window.requestAnimationFrame(frame);
    const fonts = document.fonts ? document.fonts.ready.catch(() => {}) : Promise.resolve();
    Promise.race([fonts, new Promise((resolve) => setTimeout(resolve, 1200))]).then(start);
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
      const count = Math.min(40, Math.max(18, Math.floor((width * height) / 26000)));
      const palette = ["#2dd4bf", "#38bdf8", "#a78bfa"];
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.14,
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

    let onScreen = true;
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => {
        onScreen = entries[entries.length - 1].isIntersecting;
      }).observe(canvas);
    }

    function drawFrame(ts) {
      if (!onScreen && !REDUCED_MOTION) {
        rafId = window.requestAnimationFrame(drawFrame);
        return;
      }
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
            a.x += (pdx / pdist) * 0.05;
            a.y += (pdy / pdist) * 0.05;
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
              const p = (t * 0.16 + (i + j) * 0.17) % 1;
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
        const pulse = n.hub ? 1 + Math.sin(t * 1.1 + n.phase) * 0.12 : 1;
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
     5. Research showcase: one button per slide
     ------------------------------------------------------------------ */
  function setupShowcase() {
    const root = document.getElementById("showcase");
    if (!root) return;
    const DWELL_MS = 7500;
    const byId = (id) => document.getElementById(id);
    const slides = Array.from(root.querySelectorAll(".sc-slide"));
    const tabs = Array.from(document.querySelectorAll("#sc-tabs button"));
    const pauseBtn = byId("sc-pause");
    const dialog = byId("sc-dialog");
    const holds = new Set(); // reasons the rotation is held: hover, focus, dialog, offscreen, hidden
    let current = 0;
    let stopped = REDUCED_MOTION;

    // The progress bar is the clock: when its animation ends, the next slide shows.
    const clock = byId("sc-bar").animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: DWELL_MS, fill: "both" });
    clock.onfinish = () => show(current + 1);

    function sync() {
      if (stopped || holds.size) clock.pause();
      else clock.play();
      pauseBtn.setAttribute("aria-pressed", String(stopped));
      pauseBtn.setAttribute("aria-label", stopped ? "Resume rotation" : "Pause rotation");
    }
    function hold(reason, on) {
      if (on) holds.add(reason);
      else holds.delete(reason);
      sync();
    }

    function show(index, announce) {
      current = (index + slides.length) % slides.length;
      // Images load one slide ahead
      [current, (current + 1) % slides.length].forEach((i) => slides[i].classList.add("is-loaded"));
      slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
      byId("sc-slides").setAttribute("aria-live", announce ? "polite" : "off");
      byId("sc-count").textContent = `${current + 1} / ${slides.length}`;
      tabs.forEach((tab, i) => tab.setAttribute("aria-pressed", String(i === current)));
      clock.currentTime = 0;
      sync();
    }

    byId("sc-prev").addEventListener("click", () => show(current - 1, true));
    byId("sc-next").addEventListener("click", () => show(current + 1, true));
    pauseBtn.addEventListener("click", () => {
      stopped = !stopped;
      sync();
    });
    tabs.forEach((tab, i) => tab.addEventListener("click", () => show(i, true)));
    root.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      e.preventDefault();
      const inSlide = document.activeElement.closest(".sc-slide");
      show(current + (e.key === "ArrowRight" ? 1 : -1), true);
      if (inSlide) slides[current].querySelector(".sc-fig").focus({ preventScroll: true });
    });

    root.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") hold("hover", true); });
    root.addEventListener("pointerleave", () => hold("hover", false));
    root.addEventListener("focusin", (e) => { if (e.target.matches(":focus-visible")) hold("focus", true); });
    root.addEventListener("focusout", (e) => { if (!root.contains(e.relatedTarget)) hold("focus", false); });
    document.addEventListener("visibilitychange", () => hold("hidden", document.hidden));
    if ("IntersectionObserver" in window) {
      new IntersectionObserver((entries) => hold("offscreen", !entries[entries.length - 1].isIntersecting), { threshold: 0.2 }).observe(root);
    }

    // Swipe: a mostly horizontal drag of 40 px or more
    let from = null;
    let swiped = false;
    root.addEventListener("touchstart", (e) => {
      swiped = false;
      from = e.touches.length === 1 ? [e.touches[0].clientX, e.touches[0].clientY] : null;
    }, { passive: true });
    root.addEventListener("touchend", (e) => {
      if (!from) return;
      const dx = e.changedTouches[0].clientX - from[0];
      const dy = e.changedTouches[0].clientY - from[1];
      from = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      swiped = true;
      show(current + (dx < 0 ? 1 : -1), true);
    }, { passive: true });

    // Enlarged figure
    const view = byId("sc-dialog-view");
    const big = byId("sc-dialog-img");
    root.querySelectorAll(".sc-fig").forEach((fig) => {
      fig.addEventListener("click", () => {
        if (swiped) { swiped = false; return; }
        const small = fig.querySelector("img");
        const slide = fig.closest(".sc-slide");
        big.src = fig.dataset.full;
        big.alt = small.alt;
        byId("sc-dialog-text").textContent = `${small.alt}. ${slide.dataset.credit || slide.querySelector(".sc-meta").textContent}`;
        view.classList.remove("is-zoomed");
        dialog.showModal();
        document.body.style.overflow = "hidden";
        hold("dialog", true);
      });
    });
    view.addEventListener("click", (e) => {
      if (e.target !== big) { dialog.close(); return; }
      // Toggle between fit-to-screen and actual pixels, keeping the clicked point in view
      const r = big.getBoundingClientRect();
      const fx = (e.clientX - r.left) / r.width;
      const fy = (e.clientY - r.top) / r.height;
      if (view.classList.toggle("is-zoomed")) {
        view.scrollLeft = big.offsetWidth * fx - view.clientWidth / 2;
        view.scrollTop = big.offsetHeight * fy - view.clientHeight / 2;
      }
    });
    byId("sc-dialog-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("close", () => {
      document.body.style.overflow = "";
      big.removeAttribute("src");
      hold("dialog", false);
    });

    show(0);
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

  // Back to top: shown once the intro has scrolled away
  function setupBackToTop() {
    const button = document.getElementById("to-top");
    const hero = document.querySelector(".hero");
    if (!button || !hero || !("IntersectionObserver" in window)) return;
    const header = document.getElementById("top");
    new IntersectionObserver((entries) => {
      button.classList.toggle("is-visible", !entries[entries.length - 1].isIntersecting);
    }, { rootMargin: `-${header.offsetHeight}px 0px 0px 0px` }).observe(hero);
    button.addEventListener("click", () => {
      window.scrollTo({ top: 0 }); // smooth or instant, as set in the CSS
      header.focus({ preventScroll: true });
    });
  }

  /* Initialize */
  renderProfile();
  renderResearchImpact();
  renderPortals();
  renderExperience();
  renderEducation();
  setupPublicationsUI();
  setupAIAgentModal();
  setupSpotlightCards();
  setupScrollProgress();
  setupRevealObserver();
  setupNavigationAndTheme();
  setupIntroTypewriter();
  setupHeroNetworkCanvas();
  setupShowcase();
  setupBackToTop();
  setupGitHubHeatmap();
  setupRepositoryDashboard();
})();

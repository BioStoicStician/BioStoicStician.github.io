(function () {
  "use strict";

  const data = window.SITE_DATA;
  if (!data) return;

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
      /(M\.\s*S\.\s*A\.\s*Hossain|S\.\s*A\.\s*Hossain|Sakib Abrar Hossain)/g,
      "<strong>$1</strong>"
    );
  }

  /* ------------------------------------------------------------------
     1. Populate Profile, About, Keywords, Pillars, Experience, Education
     ------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    const statusEl = document.getElementById("hero-status");
    const nameEl = document.getElementById("hero-name");
    const cardNameEl = document.getElementById("card-name");
    const taglineEl = document.getElementById("hero-tagline");
    const avatarEl = document.getElementById("profile-avatar");
    const footerYearEl = document.getElementById("footer-year");

    if (statusEl) statusEl.textContent = p.statusBadge;
    if (nameEl) nameEl.textContent = p.name;
    if (cardNameEl) cardNameEl.textContent = p.name;
    if (taglineEl) taglineEl.textContent = p.tagline;
    if (footerYearEl) footerYearEl.textContent = String(new Date().getFullYear());

    if (avatarEl && p.photo) {
      avatarEl.innerHTML = `<img src="${escapeHtml(p.photo)}" alt="${escapeHtml(p.name)}" />`;
    } else if (avatarEl) {
      avatarEl.textContent = p.initials;
    }

    if (p.email) {
      const metaRow = document.getElementById("meta-email-row");
      const metaLink = document.getElementById("meta-email-link");
      const contactItem = document.getElementById("contact-email-item");
      const contactLink = document.getElementById("contact-email-link");
      if (metaRow && metaLink) {
        metaRow.hidden = false;
        metaLink.href = `mailto:${p.email}`;
        metaLink.textContent = p.email;
      }
      if (contactItem && contactLink) {
        contactItem.hidden = false;
        contactLink.href = `mailto:${p.email}`;
        contactLink.textContent = p.email;
      }
    }

    if (p.cvUrl) {
      const cvBtn = document.getElementById("cv-button");
      if (cvBtn) {
        cvBtn.hidden = false;
        cvBtn.href = p.cvUrl;
      }
    }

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
      contactLinksEl.innerHTML = data.links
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

  function renderPillars() {
    const grid = document.getElementById("pillars-grid");
    if (!grid) return;

    grid.innerHTML = data.researchPillars
      .map(
        (pillar) => `
        <article class="pillar-card">
          <span class="pillar-number">${escapeHtml(pillar.number)}</span>
          <h3 class="pillar-title">${escapeHtml(pillar.title)}</h3>
          <p class="pillar-desc">${escapeHtml(pillar.description)}</p>
          <div class="tag-row">
            ${pillar.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  function renderPortals() {
    const grid = document.getElementById("portals-grid");
    if (!grid || !Array.isArray(data.portals)) return;

    grid.innerHTML = data.portals
      .map(
        (portal) => `
        <article class="portal-card">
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
            <a
              href="${escapeHtml(portal.url)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-primary btn-sm"
            >
              Launch Portal ↗
            </a>
          </div>
        </article>`
      )
      .join("");
  }

  function renderExperience() {
    const container = document.getElementById("experience-timeline");
    if (!container) return;

    container.innerHTML = data.experience
      .map((item) => {
        const orgHtml = item.organizationUrl
          ? `<a href="${escapeHtml(item.organizationUrl)}" target="_blank" rel="noopener noreferrer" class="inline-link">${escapeHtml(item.organization)} ↗</a>`
          : escapeHtml(item.organization);

        return `
          <article class="timeline-item">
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
      .map((edu) => {
        const isCurrent = edu.status.toLowerCase().includes("progress");
        const instParts = [edu.institution, edu.location].filter(Boolean).join(" · ");
        return `
          <article class="edu-card ${isCurrent ? "is-current" : ""}">
            <div class="edu-top">
              <h3 class="edu-degree">${escapeHtml(edu.degree)}</h3>
              <span class="edu-status">${escapeHtml(edu.status)}</span>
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
        (pub) => `
        <li class="pub-item">
          <div class="pub-year">${escapeHtml(pub.year)}</div>
          <div>
            <h3 class="pub-title">
              <a href="${escapeHtml(pub.url)}" target="_blank" rel="noopener noreferrer">
                ${escapeHtml(pub.title)}
              </a>
            </h3>
            <p class="pub-authors">${highlightAuthor(pub.authors)}</p>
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
      });
    });

    const searchInput = document.getElementById("pub-search");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        currentQuery = e.target.value || "";
        renderPublications();
      });
    }
  }

  /* ------------------------------------------------------------------
     3. Theme Toggle, Mobile Menu, Active Nav Highlighting
     ------------------------------------------------------------------ */
  function setupNavigationAndTheme() {
    const themeBtn = document.getElementById("theme-toggle");
    if (themeBtn) {
      themeBtn.addEventListener("click", () => {
        const html = document.documentElement;
        const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
        html.setAttribute("data-theme", next);
        localStorage.setItem("theme", next);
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
     4. Subtle Protein-Protein Interaction Network Canvas (Hero)
     ------------------------------------------------------------------ */
  function setupNetworkCanvas() {
    const canvas = document.getElementById("network-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes = [];
    let rafId = null;

    function createNodes() {
      const count = Math.min(44, Math.max(22, Math.floor((width * height) / 24000)));
      nodes = Array.from({ length: count }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: i % 6 === 0 ? 3.4 : 2.1,
        hub: i % 6 === 0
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

    function drawFrame() {
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      const nodeColor = isDark ? "rgba(45, 212, 191, 0.42)" : "rgba(15, 118, 110, 0.26)";
      const hubColor = isDark ? "rgba(96, 165, 250, 0.55)" : "rgba(29, 78, 216, 0.34)";
      const edgeBase = isDark ? [45, 212, 191] : [15, 118, 110];
      const maxDist = 148;

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reducedMotion) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > width) a.vx *= -1;
          if (a.y < 0 || a.y > height) a.vy *= -1;
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * (isDark ? 0.16 : 0.12);
            ctx.strokeStyle = `rgba(${edgeBase[0]}, ${edgeBase[1]}, ${edgeBase[2]}, ${alpha.toFixed(3)})`;
            ctx.lineWidth = a.hub || b.hub ? 1.15 : 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        ctx.fillStyle = n.hub ? hubColor : nodeColor;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    resize();
    drawFrame();

    let resizeTimer;
    window.addEventListener("resize", () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (rafId) cancelAnimationFrame(rafId);
        resize();
        drawFrame();
      }, 150);
    });
  }

  /* Initialize */
  renderProfile();
  renderAbout();
  renderPillars();
  renderPortals();
  renderExperience();
  renderEducation();
  setupPublicationsUI();
  setupNavigationAndTheme();
  setupNetworkCanvas();
})();

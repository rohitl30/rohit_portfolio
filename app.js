/**
 * ============================================================================
 *  ROHIT LUNIYA — PORTFOLIO INTERACTIVITY, LIVE SYNC & RENDERER
 *  Curated data: window.PORTFOLIO_DATA (data.js)
 *  Nightly live feed: data/repos_feed.json (auto-synced by GitHub Actions)
 * ============================================================================
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const state = {
    category: "All",
    search: "",
    skillFilter: null,
    feed: null,
    projects: [...DATA.projects],
  };

  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const formatInlineCode = (str) =>
    esc(str).replace(/`([^`]+)`/g, '<code class="inline-code">$1</code>');

  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function formatRelativeDate(isoStr) {
    if (!isoStr) return "";
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  }

  /* --------------------------------------------------------------------------
     Toast Helper
     -------------------------------------------------------------------------- */
  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  async function copyEmail() {
    const email = DATA.profile.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email} to clipboard`);
    } catch {
      showToast(`Email: ${email}`);
    }
  }

  /* --------------------------------------------------------------------------
     Live Feed Integration (data/repos_feed.json)
     -------------------------------------------------------------------------- */
  function mergeLiveFeed(feed) {
    state.feed = feed;
    const curatedMap = new Map(DATA.projects.map((p) => [p.repoName.toLowerCase(), p]));
    const liveByName = new Map((feed.repos || []).map((r) => [r.name.toLowerCase(), r]));

    // Skip archived/removed helper duplicates already intentionally hidden
    const hiddenRepos = new Set(["claudewar-drex"]);

    // Enrich curated projects with live pushedAt, stars, CI status, topics
    const merged = DATA.projects.map((p) => {
      const live = liveByName.get(p.repoName.toLowerCase());
      if (!live) return p;
      return {
        ...p,
        stars: live.stars,
        pushedAt: live.pushedAt,
        ci: live.ci || null,
        language: live.language,
        topics: live.topics || [],
        readmeFlags: live.readme || null,
      };
    });

    // Auto-surface any NEW public non-fork repo discovered on GitHub
    (feed.repos || []).forEach((r) => {
      const key = r.name.toLowerCase();
      if (curatedMap.has(key) || hiddenRepos.has(key) || r.isFork) return;
      merged.push({
        id: `auto-${r.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
        title: r.name.replace(/[-_]+/g, " "),
        repoName: r.name,
        category: "Auto-Synced",
        year: r.pushedAt ? String(new Date(r.pushedAt).getUTCFullYear()) : "2026",
        kind: "New · GitHub Sync",
        featured: false,
        autoDiscovered: true,
        metricBadge: r.ci?.conclusion === "success" ? "CI Passing · Auto-Discovered" : "Auto-Discovered from GitHub",
        summary:
          r.description ||
          r.readme?.excerpt ||
          "Newly published public repository automatically discovered from github.com/rohitl30.",
        highlights: [
          r.description || "Repository metadata automatically synced from GitHub REST API.",
          r.language ? `Primary language detected: ${r.language}` : "Public repository under rohitl30.",
        ],
        limitations: [
          "Auto-discovered card — detailed KPIs and curated case study will be added on the next review pass.",
        ],
        tech: r.topics && r.topics.length ? r.topics.slice(0, 8) : [r.language || "Code"],
        githubUrl: r.url,
        stars: r.stars,
        pushedAt: r.pushedAt,
        ci: r.ci || null,
        language: r.language,
      });
    });

    state.projects = merged;

    // Update sync status bar
    const stats = feed.stats || {};
    const syncedDate = formatRelativeDate(feed.lastSyncedAt);
    const metaParts = [];
    if (stats.totalPublicInclPortfolio) metaParts.push(`${stats.totalPublicInclPortfolio} public repos`);
    if (typeof stats.passingCi === "number") metaParts.push(`${stats.passingCi} passing CI`);
    if (syncedDate) metaParts.push(`Last synced ${syncedDate}`);
    const metaEl = $("#sync-meta-text");
    if (metaEl) metaEl.textContent = metaParts.join(" · ") || "Live GitHub feed loaded";

    // Update dynamic metric counters if present
    DATA.metrics.forEach((m) => {
      if (m.dynamicKey && stats[m.dynamicKey] != null) {
        m.value = stats[m.dynamicKey];
      }
    });
    renderMetrics(true);
    renderFilterTabs();
    renderProjects();
  }

  async function loadLiveFeed() {
    try {
      const resp = await fetch("data/repos_feed.json", { cache: "no-cache" });
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const feed = await resp.json();
      mergeLiveFeed(feed);
    } catch {
      const metaEl = $("#sync-meta-text");
      if (metaEl) metaEl.textContent = "Showing curated snapshot · nightly sync active on GitHub Pages";
    }
  }

  /* --------------------------------------------------------------------------
     1. Render Profile, Hero & Contact
     -------------------------------------------------------------------------- */
  function renderProfile() {
    const p = DATA.profile;
    $("#brand-initials").textContent = p.initials;
    $("#brand-name").textContent = p.name;
    $("#nav-availability").textContent = p.availabilityBadge;
    $("#hero-availability").textContent = p.availabilityBadge;
    $("#hero-role-tagline").textContent = p.roleTagline;
    $("#hero-headline").textContent = p.headline;
    $("#hero-bio").textContent = p.bio;
    $("#portrait-name").textContent = p.name;
    $("#portrait-location").textContent = p.location;
    $("#cta-availability").textContent = p.availabilityDetail || p.availabilityBadge;
    $("#cta-email-text").textContent = p.email;
    $("#footer-name").textContent = p.name;
    $("#footer-year").textContent = new Date().getFullYear();

    const photo = $("#hero-photo");
    if (photo && p.photo) photo.src = p.photo;

    const resumeBtn = $("#hero-resume-btn");
    if (resumeBtn && p.resumeUrl && p.resumeUrl !== "#contact") {
      resumeBtn.href = p.resumeUrl;
      resumeBtn.target = "_blank";
      resumeBtn.rel = "noopener noreferrer";
      resumeBtn.querySelector("span").textContent = "View Resume ↗";
    }

    $("#cta-linkedin").href = p.links.linkedin;
    $("#cta-github").href = p.links.github;

    $("#hero-social-links").innerHTML = `
      <a class="social-chip" href="${esc(p.links.github)}" target="_blank" rel="noopener noreferrer">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55 0-.27-.01-1.17-.02-2.12-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.26 5.68.42.36.79 1.07.79 2.15 0 1.55-.01 2.8-.01 3.18 0 .31.21.66.79.55C20.21 21.39 23.5 17.08 23.5 12 23.5 5.65 18.35.5 12 .5z"/>
        </svg>
        <span>github.com/rohitl30</span>
      </a>
      <a class="social-chip" href="${esc(p.links.linkedin)}" target="_blank" rel="noopener noreferrer">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/>
        </svg>
        <span>LinkedIn Profile</span>
      </a>
    `;

    $("#copy-email-hero")?.addEventListener("click", copyEmail);
    $("#copy-email-cta")?.addEventListener("click", copyEmail);
  }

  /* --------------------------------------------------------------------------
     2. Metrics Strip with Animated Counters
     -------------------------------------------------------------------------- */
  function renderMetrics(skipAnim = false) {
    const grid = $("#metrics-grid");
    grid.innerHTML = DATA.metrics
      .map((m, idx) => {
        const display = m.textValue
          ? esc(m.textValue)
          : skipAnim
          ? `${Number(m.value).toFixed(m.decimals || 0)}${esc(m.suffix || "")}`
          : `<span class="count-num" data-target="${m.value}" data-decimals="${m.decimals || 0}" data-suffix="${esc(m.suffix || "")}">0</span>`;
        return `
          <div class="metric-card spotlight-card" style="--delay:${idx * 60}ms">
            <div class="metric-val">${display}</div>
            <div class="metric-label">${esc(m.label)}</div>
            <div class="metric-sub">${esc(m.sublabel)}</div>
          </div>
        `;
      })
      .join("");
    bindSpotlights();
  }

  function animateCounter(el) {
    if (el.dataset.done) return;
    el.dataset.done = "1";
    const target = parseFloat(el.dataset.target);
    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const suffix = el.dataset.suffix || "";
    const duration = 850;
    const start = performance.now();

    function frame(now) {
      const t = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
      if (t < 1) requestAnimationFrame(frame);
      else el.textContent = `${target.toFixed(decimals)}${suffix}`;
    }
    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------------------
     3. Interactive Projects Grid & Role/Category Filtering
     -------------------------------------------------------------------------- */
  function getCategories() {
    const counts = {
      All: state.projects.length,
      Featured: state.projects.filter((p) => p.featured).length,
    };
    state.projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return Object.entries(counts);
  }

  function renderFilterTabs() {
    const tabs = $("#filter-tabs");
    tabs.innerHTML = getCategories()
      .map(
        ([cat, count]) => `
        <button
          type="button"
          role="tab"
          aria-selected="${state.category === cat}"
          class="filter-tab ${state.category === cat ? "active" : ""}"
          data-cat="${esc(cat)}"
        >
          <span>${esc(cat)}</span>
          <span class="tab-count">${count}</span>
        </button>
      `
      )
      .join("");

    $$("#filter-tabs .filter-tab").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = btn.dataset.cat;
        renderFilterTabs();
        renderProjects();
      });
    });
  }

  function getFilteredProjects() {
    const q = state.search.trim().toLowerCase();
    return state.projects.filter((p) => {
      const matchesCat =
        state.category === "All" ||
        (state.category === "Featured" ? Boolean(p.featured) : p.category === state.category);
      const matchesSkill =
        !state.skillFilter ||
        p.tech.some((t) => t.toLowerCase().includes(state.skillFilter.toLowerCase())) ||
        (p.topics || []).some((t) => t.toLowerCase().includes(state.skillFilter.toLowerCase()));
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.repoName.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q)) ||
        (p.topics || []).some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSkill && matchesSearch;
    });
  }

  function ciBadgeHtml(ci) {
    if (!ci || !ci.conclusion) return "";
    if (ci.conclusion === "success") {
      return `<span class="ci-badge ci-pass" title="Latest GitHub Actions CI passed">● CI Passing</span>`;
    }
    if (ci.conclusion === "failure") {
      return `<span class="ci-badge ci-fail" title="Latest GitHub Actions CI failed">● CI Failing</span>`;
    }
    return "";
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    const empty = $("#projects-empty");
    const items = getFilteredProjects();

    const skillBanner = $("#active-skill-banner");
    if (state.skillFilter) {
      skillBanner.classList.remove("hidden");
      $("#active-skill-name").textContent = state.skillFilter;
    } else {
      skillBanner.classList.add("hidden");
    }

    $$(".skill-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.skill === state.skillFilter);
    });

    if (items.length === 0) {
      grid.innerHTML = "";
      empty.classList.remove("hidden");
      return;
    }

    empty.classList.add("hidden");
    grid.innerHTML = items
      .map((p, i) => {
        const visibleTech = p.tech.slice(0, 4);
        const extra = p.tech.length - visibleTech.length;
        const ciHtml = ciBadgeHtml(p.ci);
        return `
          <article
            class="project-card spotlight-card ${p.featured ? "is-featured" : ""} ${p.autoDiscovered ? "is-auto" : ""}"
            data-id="${esc(p.id)}"
            tabindex="0"
            role="button"
            aria-label="Open details for ${esc(p.title)}"
            style="animation-delay: ${Math.min(i * 35, 280)}ms"
          >
            <div class="card-top">
              <span class="card-cat ${p.autoDiscovered ? "card-auto-badge" : ""}">${esc(p.category)}</span>
              <span class="card-meta-right">${ciHtml || `${esc(p.year)} · ${esc(p.kind)}`}</span>
            </div>

            <h3 class="card-title">${esc(p.title)}</h3>
            ${p.metricBadge ? `<div class="card-metric">${esc(p.metricBadge)}</div>` : ""}
            <p class="card-summary">${esc(p.summary)}</p>

            <div class="card-tech">
              ${visibleTech.map((t) => `<span class="tech-pill">${esc(t)}</span>`).join("")}
              ${extra > 0 ? `<span class="tech-pill">+${extra}</span>` : ""}
            </div>

            <div class="card-footer">
              <span class="card-detail-link">Case Study →</span>
              <a
                class="card-github-link"
                href="${esc(p.githubUrl)}"
                target="_blank"
                rel="noopener noreferrer"
                onclick="event.stopPropagation()"
              >
                GitHub ↗
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    $$(".project-card").forEach((card) => {
      const open = () => openProjectModal(card.dataset.id);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });

    bindSpotlights();
  }

  /* --------------------------------------------------------------------------
     4. Skills Matrix
     -------------------------------------------------------------------------- */
  function renderSkills() {
    $("#skills-grid").innerHTML = DATA.skills
      .map(
        (group, idx) => `
        <div class="skill-group-card spotlight-card reveal" style="--delay:${idx * 70}ms">
          <h3 class="skill-group-title">${esc(group.group)}</h3>
          <div class="skill-pills">
            ${group.items
              .map(
                (item) => `
              <button type="button" class="skill-btn" data-skill="${esc(item)}">
                ${esc(item)}
              </button>
            `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    $$(".skill-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = btn.dataset.skill;
        state.skillFilter = state.skillFilter === chosen ? null : chosen;
        state.category = "All";
        renderFilterTabs();
        renderProjects();
        $("#projects").scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Background: Education & Experience
     -------------------------------------------------------------------------- */
  function renderBackground() {
    $("#education-list").innerHTML = DATA.education
      .map(
        (edu) => `
        <div class="timeline-card spotlight-card">
          <div class="timeline-top">
            <span class="timeline-title">${esc(edu.degree)}</span>
            <span class="timeline-period">${esc(edu.period)}</span>
          </div>
          <div class="timeline-org">${esc(edu.institution)}</div>
          <p class="timeline-desc">${esc(edu.details)}</p>
        </div>
      `
      )
      .join("");

    $("#experience-list").innerHTML = DATA.experience
      .map(
        (exp) => `
        <div class="timeline-card spotlight-card">
          <div class="timeline-top">
            <span class="timeline-title">${esc(exp.role)}</span>
            <span class="timeline-period">${esc(exp.period)}</span>
          </div>
          <div class="timeline-org">${esc(exp.company)}</div>
          <ul class="timeline-bullets">
            ${exp.bullets.map((b) => `<li>${esc(b)}</li>`).join("")}
          </ul>
        </div>
      `
      )
      .join("");
  }

  /* --------------------------------------------------------------------------
     6. Project Case Study Modal
     -------------------------------------------------------------------------- */
  function openProjectModal(projectId) {
    const project = state.projects.find((p) => p.id === projectId);
    if (!project) return;

    $("#modal-badges").innerHTML = `
      <span class="card-cat">${esc(project.category)}</span>
      <span class="tech-pill">${esc(project.year)} · ${esc(project.kind)}</span>
      ${project.metricBadge ? `<span class="card-metric">${esc(project.metricBadge)}</span>` : ""}
      ${ciBadgeHtml(project.ci)}
    `;
    $("#modal-title").textContent = project.title;

    const metaParts = [];
    if (project.pushedAt) metaParts.push(`Updated ${formatRelativeDate(project.pushedAt)}`);
    if (project.language) metaParts.push(project.language);
    if (typeof project.stars === "number" && project.stars > 0) metaParts.push(`★ ${project.stars}`);
    const metaRow = $("#modal-meta-row");
    if (metaRow) {
      metaRow.textContent = metaParts.join(" · ");
      metaRow.classList.toggle("hidden", metaParts.length === 0);
    }

    $("#modal-summary").textContent = project.summary;
    $("#modal-highlights").innerHTML = (project.highlights || [])
      .map((h) => `<li>${formatInlineCode(h)}</li>`)
      .join("");

    const limWrap = $("#modal-limitations-wrap");
    const limList = $("#modal-limitations");
    if (project.limitations && project.limitations.length) {
      limWrap.classList.remove("hidden");
      limList.innerHTML = project.limitations.map((l) => `<li>${formatInlineCode(l)}</li>`).join("");
    } else {
      limWrap.classList.add("hidden");
      limList.innerHTML = "";
    }

    $("#modal-tech").innerHTML = project.tech
      .map((t) => `<span class="tech-pill">${esc(t)}</span>`)
      .join("");
    $("#modal-repo-path").textContent = `rohitl30/${project.repoName}`;
    $("#modal-github-link").href = project.githubUrl;

    $("#project-modal").classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeProjectModal() {
    $("#project-modal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     7. Command Palette (Ctrl+K / Cmd+K)
     -------------------------------------------------------------------------- */
  function getCommandItems() {
    const base = [
      { label: "Filter: Featured Flagship Repos", sub: "Filter", run: () => { state.category = "Featured"; renderFilterTabs(); renderProjects(); $("#projects").scrollIntoView({ behavior: "smooth" }); } },
      { label: "Go to Projects", sub: "Section", run: () => $("#projects").scrollIntoView({ behavior: "smooth" }) },
      { label: "Go to Technical Skills", sub: "Section", run: () => $("#skills").scrollIntoView({ behavior: "smooth" }) },
      { label: "Go to Background & Education", sub: "Section", run: () => $("#background").scrollIntoView({ behavior: "smooth" }) },
      { label: "Go to Contact (Summer 2027)", sub: "Section", run: () => $("#contact").scrollIntoView({ behavior: "smooth" }) },
      { label: `Copy Email (${DATA.profile.email})`, sub: "Action", run: copyEmail },
      { label: "Open GitHub Profile", sub: "External", run: () => window.open(DATA.profile.links.github, "_blank", "noopener") },
      { label: "Open LinkedIn Profile", sub: "External", run: () => window.open(DATA.profile.links.linkedin, "_blank", "noopener") },
    ];
    const projectItems = state.projects.map((p) => ({
      label: p.title,
      sub: `${p.category} · ${p.year}`,
      run: () => openProjectModal(p.id),
    }));
    return [...base, ...projectItems];
  }

  let cmdSelectedIdx = 0;

  function renderCmdList(query = "") {
    const q = query.trim().toLowerCase();
    const all = getCommandItems();
    const filtered = q
      ? all.filter((item) => item.label.toLowerCase().includes(q) || item.sub.toLowerCase().includes(q))
      : all;

    cmdSelectedIdx = 0;
    const list = $("#cmd-list");
    if (!filtered.length) {
      list.innerHTML = `<div style="padding:16px;color:var(--text-muted);font-size:14px;">No matching commands or projects.</div>`;
      return;
    }

    list.innerHTML = filtered
      .map(
        (item, idx) => `
        <button type="button" class="cmd-item ${idx === 0 ? "selected" : ""}" data-idx="${idx}">
          <span>${esc(item.label)}</span>
          <span class="cmd-item-sub">${esc(item.sub)}</span>
        </button>
      `
      )
      .join("");

    $$("#cmd-list .cmd-item").forEach((btn, idx) => {
      btn.addEventListener("click", () => {
        closeCmdModal();
        filtered[idx].run();
      });
    });

    list._filtered = filtered;
  }

  function openCmdModal() {
    $("#cmd-modal").classList.remove("hidden");
    const input = $("#cmd-input");
    input.value = "";
    renderCmdList("");
    setTimeout(() => input.focus(), 20);
    document.body.style.overflow = "hidden";
  }

  function closeCmdModal() {
    $("#cmd-modal").classList.add("hidden");
    document.body.style.overflow = "";
  }

  /* --------------------------------------------------------------------------
     8. Animations: Spotlight, Scroll Reveal, Progress & Nav Spy
     -------------------------------------------------------------------------- */
  function bindSpotlights() {
    $$(".spotlight-card").forEach((card) => {
      if (card.dataset.spotBound) return;
      card.dataset.spotBound = "1";
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
        card.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
      });
    });
  }

  function setupObservers() {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            entry.target.querySelectorAll(".count-num").forEach(animateCounter);
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    $$(".reveal").forEach((el) => revealObs.observe(el));

    const sections = ["projects", "skills", "background", "contact"];
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        $("#scroll-progress").style.width = `${pct}%`;
        $("#site-header").classList.toggle("scrolled", scrollTop > 12);

        let current = "";
        sections.forEach((id) => {
          const sec = document.getElementById(id);
          if (sec && scrollTop >= sec.offsetTop - 160) current = id;
        });
        $$(".nav-link").forEach((a) => {
          a.classList.toggle("active", a.getAttribute("href") === `#${current}`);
        });
      },
      { passive: true }
    );
  }

  function init() {
    renderProfile();
    renderMetrics();
    renderFilterTabs();
    renderProjects();
    renderSkills();
    renderBackground();
    bindSpotlights();
    setupObservers();
    loadLiveFeed();

    $("#project-search").addEventListener("input", (e) => {
      state.search = e.target.value;
      renderProjects();
    });

    $("#clear-skill-filter").addEventListener("click", () => {
      state.skillFilter = null;
      renderProjects();
    });

    $("#reset-filters-btn").addEventListener("click", () => {
      state.category = "All";
      state.search = "";
      state.skillFilter = null;
      $("#project-search").value = "";
      renderFilterTabs();
      renderProjects();
    });

    $("#modal-close").addEventListener("click", closeProjectModal);
    $("#project-modal").addEventListener("click", (e) => {
      if (e.target === $("#project-modal")) closeProjectModal();
    });

    $("#cmd-open-btn").addEventListener("click", openCmdModal);
    $("#cmd-modal").addEventListener("click", (e) => {
      if (e.target === $("#cmd-modal")) closeCmdModal();
    });

    $("#cmd-input").addEventListener("input", (e) => renderCmdList(e.target.value));
    $("#cmd-input").addEventListener("keydown", (e) => {
      const list = $("#cmd-list");
      const items = $$("#cmd-list .cmd-item");
      if (!items.length) return;

      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx + 1) % items.length;
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdSelectedIdx = (cmdSelectedIdx - 1 + items.length) % items.length;
      } else if (e.key === "Enter") {
        e.preventDefault();
        closeCmdModal();
        list._filtered?.[cmdSelectedIdx]?.run();
        return;
      } else {
        return;
      }

      items.forEach((el, idx) => el.classList.toggle("selected", idx === cmdSelectedIdx));
      items[cmdSelectedIdx]?.scrollIntoView({ block: "nearest" });
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if ($("#cmd-modal").classList.contains("hidden")) openCmdModal();
        else closeCmdModal();
      } else if (e.key === "Escape") {
        closeProjectModal();
        closeCmdModal();
      }
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();

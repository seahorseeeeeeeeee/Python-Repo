(function () {
  const DATA_URL = "data/profile.json";

  const selectOne = (selector) => document.querySelector(selector);
  const selectAll = (selector) => Array.from(document.querySelectorAll(selector));

  const state = {
    data: null,
    githubRepos: [],
    theme: "system"
  };

  function setTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
    renderThemeToggle();
  }

  function initTheme(siteTheme) {
    const saved = localStorage.getItem("theme");
    setTheme(saved || siteTheme || "system");
  }

  function renderThemeToggle() {
    const button = selectOne("#themeToggle");
    const theme = state.theme;
    const next = theme === "dark" ? "light" : theme === "light" ? "system" : "dark";
    button.innerHTML = getIcon(theme === "dark" ? "moon" : theme === "light" ? "sun" : "system");
    button.setAttribute("title", `Theme: ${theme} (click for ${next})`);
    button.onclick = () => setTheme(next);
  }

  async function loadData() {
    const response = await fetch(DATA_URL, { cache: "no-cache" });
    if (!response.ok) throw new Error(`Failed to load ${DATA_URL}`);
    const data = await response.json();
    state.data = data;
    return data;
  }

  function renderIdentity(data) {
    document.title = data.site?.title || "Portfolio";
    selectOne("#brand").textContent = data.profile?.name || "Your Name";
    selectOne("#footerName").textContent = data.profile?.name || "Your Name";
    selectOne("#year").textContent = String(new Date().getFullYear());
  }

  function renderAbout(profile) {
    const avatar = selectOne("#avatar");
    if (profile?.avatar) {
      avatar.src = profile.avatar;
      avatar.alt = `${profile.name} avatar`;
    } else {
      avatar.style.display = "none";
    }
    selectOne("#name").textContent = profile?.name || "Your Name";
    selectOne("#headline").textContent = profile?.headline || "";
    selectOne("#location").textContent = profile?.location || "";
    selectOne("#aboutText").textContent = profile?.about || "";

    const emailLink = selectOne("#emailLink");
    if (profile?.email) {
      emailLink.href = `mailto:${profile.email}`;
    } else {
      emailLink.style.display = "none";
    }
  }

  function renderSocialLinks(social) {
    const container = selectOne("#socialLinks");
    container.innerHTML = "";
    if (!Array.isArray(social)) return;
    for (const entry of social) {
      if (!entry?.url) continue;
      const a = document.createElement("a");
      a.href = entry.url;
      a.target = entry.url.startsWith("http") ? "_blank" : "_self";
      a.rel = a.target === "_blank" ? "noopener" : "";
      a.innerHTML = `${getIcon(entry.label)}<span>${entry.label}</span>`;
      container.appendChild(a);
    }
  }

  function renderProjects(projects) {
    const grid = selectOne("#projectsGrid");
    grid.innerHTML = "";

    if (!Array.isArray(projects) || projects.length === 0) {
      grid.innerHTML = '<p class="muted">No projects yet.</p>';
      return;
    }

    const tagSet = new Set();
    projects.forEach(p => (p.tags || []).forEach(t => tagSet.add(t)));
    renderProjectFilters(["All", ...Array.from(tagSet)]);

    function createProjectCard(project) {
      const card = document.createElement("article");
      card.className = "card";
      card.dataset.tags = (project.tags || []).join(",");

      const titleRow = document.createElement("div");
      titleRow.style.display = "flex";
      titleRow.style.alignItems = "center";
      titleRow.style.justifyContent = "space-between";
      const h3 = document.createElement("h3");
      h3.textContent = project.title;
      titleRow.appendChild(h3);
      const linksWrap = document.createElement("div");
      linksWrap.style.display = "flex";
      linksWrap.style.gap = "8px";
      if (project.links?.repo) {
        const repo = document.createElement("a");
        repo.href = project.links.repo;
        repo.target = "_blank";
        repo.rel = "noopener";
        repo.className = "btn btn-ghost";
        repo.innerHTML = `${getIcon("github")}<span>Repo</span>`;
        linksWrap.appendChild(repo);
      }
      if (project.links?.demo) {
        const demo = document.createElement("a");
        demo.href = project.links.demo;
        demo.target = "_blank";
        demo.rel = "noopener";
        demo.className = "btn btn-ghost";
        demo.innerHTML = `${getIcon("external")}<span>Demo</span>`;
        linksWrap.appendChild(demo);
      }
      titleRow.appendChild(linksWrap);
      card.appendChild(titleRow);

      const desc = document.createElement("p");
      desc.textContent = project.description || "";
      card.appendChild(desc);

      const progressWrap = document.createElement("div");
      progressWrap.className = "progress";
      const bar = document.createElement("div");
      bar.className = "progress-bar";
      const pct = Math.max(0, Math.min(100, Number(project.progress || 0)));
      bar.style.width = pct + "%";
      bar.setAttribute("aria-valuenow", String(pct));
      bar.setAttribute("aria-valuemin", "0");
      bar.setAttribute("aria-valuemax", "100");
      bar.setAttribute("role", "progressbar");
      progressWrap.appendChild(bar);
      const label = document.createElement("div");
      label.className = "progress-label";
      label.textContent = `Progress: ${pct}%`;
      card.appendChild(progressWrap);
      card.appendChild(label);

      const milestones = document.createElement("div");
      milestones.className = "milestones";
      (project.milestones || []).forEach(m => {
        const item = document.createElement("span");
        item.className = "milestone" + (m.complete ? " complete" : "");
        const dot = document.createElement("span");
        dot.className = "dot";
        const text = document.createElement("span");
        text.textContent = `${m.label}${m.date ? ` — ${m.date}` : ""}`;
        item.appendChild(dot);
        item.appendChild(text);
        milestones.appendChild(item);
      });
      if (milestones.children.length) card.appendChild(milestones);

      const tags = document.createElement("div");
      tags.className = "tags";
      (project.tags || []).forEach(t => {
        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = t;
        tags.appendChild(tag);
      });
      if (tags.children.length) card.appendChild(tags);

      return card;
    }

    projects.forEach(p => grid.appendChild(createProjectCard(p)));
  }

  function renderProjectFilters(filters) {
    const container = selectOne("#projectFilters");
    container.innerHTML = "";
    if (!filters || filters.length === 0) return;

    let current = "All";

    function updateButtons() {
      selectAll(".filter-btn").forEach(btn => btn.setAttribute("aria-pressed", String(btn.dataset.tag === current)));
      const items = selectAll("#projectsGrid .card");
      items.forEach(item => {
        if (current === "All") { item.style.display = "block"; return; }
        const tags = (item.dataset.tags || "").split(",").map(s => s.trim()).filter(Boolean);
        item.style.display = tags.includes(current) ? "block" : "none";
      });
    }

    for (const tag of filters) {
      const btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.type = "button";
      btn.textContent = tag;
      btn.dataset.tag = String(tag);
      btn.setAttribute("aria-pressed", String(tag === current));
      btn.onclick = () => { current = String(tag); updateButtons(); };
      container.appendChild(btn);
    }

    updateButtons();
  }

  function formatRelativeTime(iso) {
    try {
      const dt = new Date(iso);
      const seconds = Math.floor((Date.now() - dt.getTime()) / 1000);
      const rtf = new Intl.RelativeTimeFormat(undefined, { numeric: "auto" });
      const units = [
        [60, "second"],
        [60, "minute"],
        [24, "hour"],
        [7, "day"],
        [4.34524, "week"],
        [12, "month"],
        [Number.POSITIVE_INFINITY, "year"]
      ];
      let duration = seconds;
      let unit = "second";
      for (const [step, name] of units) {
        if (Math.abs(duration) < step) { unit = name; break; }
        duration = duration / step;
        unit = name;
      }
      duration = Math.round(duration) * -1;
      return rtf.format(duration, unit);
    } catch {
      return "";
    }
  }

  function renderGithubSubtitle(username) {
    const subtitle = selectOne("#githubSubtitle");
    if (username) subtitle.textContent = `Latest repositories for @${username}`;
  }

  async function fetchGithubRepos(config) {
    const { username, showForks, sortBy, limit, pinned } = config || {};
    if (!username) return [];
    try {
      const cacheKey = `gh:${username}`;
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        const ageMs = Date.now() - (parsed.timestamp || 0);
        if (ageMs < 60 * 60 * 1000) return parsed.data || [];
      }
      const resp = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`);
      if (!resp.ok) throw new Error(`GitHub API error ${resp.status}`);
      let repos = await resp.json();
      if (!showForks) repos = repos.filter(r => !r.fork);
      if (sortBy === "stars") repos.sort((a, b) => (b.stargazers_count || 0) - (a.stargazers_count || 0));
      else repos.sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at));

      if (Array.isArray(pinned) && pinned.length) {
        const pinnedSet = new Set(pinned);
        const pinnedRepos = repos.filter(r => pinnedSet.has(r.name));
        const others = repos.filter(r => !pinnedSet.has(r.name));
        repos = [...pinnedRepos, ...others];
      }

      if (limit) repos = repos.slice(0, limit);

      localStorage.setItem(cacheKey, JSON.stringify({ timestamp: Date.now(), data: repos }));
      return repos;
    } catch (err) {
      const notice = selectOne("#githubNotice");
      notice.hidden = false;
      notice.textContent = "Could not load GitHub repositories (rate-limited or offline).";
      return [];
    }
  }

  function renderGithubRepos(repos) {
    const grid = selectOne("#githubGrid");
    grid.innerHTML = "";
    if (!Array.isArray(repos) || repos.length === 0) {
      grid.innerHTML = '<p class="muted">No repositories to show.</p>';
      return;
    }

    for (const repo of repos) {
      const card = document.createElement("article");
      card.className = "card";

      const title = document.createElement("h3");
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener";
      link.textContent = repo.name;
      title.appendChild(link);
      card.appendChild(title);

      if (repo.description) {
        const p = document.createElement("p");
        p.textContent = repo.description;
        card.appendChild(p);
      }

      const meta = document.createElement("div");
      meta.className = "meta";
      meta.innerHTML = `⭐ ${repo.stargazers_count || 0} • ⑂ ${repo.forks_count || 0} • ${repo.language || ""} • updated ${formatRelativeTime(repo.updated_at)}`;
      card.appendChild(meta);

      grid.appendChild(card);
    }
  }

  function renderCV(cv) {
    const frame = selectOne("#cvFrame");
    const download = selectOne("#cvDownload");
    const open = selectOne("#cvOpen");
    if (!cv?.url) {
      frame.replaceWith(document.createTextNode("Upload your C.V. to assets/cv and set the URL in data/profile.json"));
      download.style.display = "none";
      open.style.display = "none";
      return;
    }
    frame.src = cv.url;
    download.href = cv.url;
    if (cv.downloadName) download.download = cv.downloadName;
    open.href = cv.url;
  }

  function getIcon(name) {
    const size = 18;
    const icons = {
      sun: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 4V2M12 22v-2M4.93 4.93 3.52 3.52M20.48 20.48l-1.41-1.41M4 12H2m20 0h-2M4.93 19.07l-1.41 1.41M20.48 3.52l-1.41 1.41" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="1.5"/></svg>`,
      moon: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      system: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="4" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M8 20h8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
      github: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M12 .5a12 12 0 0 0-3.79 23.4c.6.11.82-.26.82-.58 0-.29-.01-1.05-.02-2.07-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.35-1.76-1.35-1.76-1.1-.75.08-.74.08-.74 1.22.09 1.86 1.25 1.86 1.25 1.08 1.85 2.83 1.31 3.52 1 .11-.78.42-1.31.76-1.61-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.16 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.28-1.55 3.29-1.23 3.29-1.23.66 1.64.24 2.86.12 3.16.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22 0 1.6-.02 2.9-.02 3.3 0 .32.21.7.82.58A12 12 0 0 0 12 .5Z"/></svg>`,
      external: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14 3h7v7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 14 21 3" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 14v7h-7M3 10V3h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
      Email: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="m4 7 7.2 5.4a2 2 0 0 0 2.4 0L21 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>`,
      LinkedIn: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM0 8h5v16H0V8zm7.5 0h4.8v2.2h.07c.67-1.27 2.3-2.6 4.74-2.6 5.07 0 6 3.34 6 7.68V24h-5V16.4c0-1.82-.03-4.16-2.54-4.16-2.54 0-2.93 1.98-2.93 4.03V24h-5V8z"/></svg>`,
      Twitter: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg"><path d="M23.4 4.8c-.8.4-1.7.7-2.6.8.9-.6 1.6-1.4 1.9-2.5-.9.5-1.9.9-3 1.1A4.5 4.5 0 0 0 12 7.5c0 .4 0 .7.1 1.1-3.7-.2-6.9-1.9-9.1-4.6-.4.7-.7 1.4-.7 2.3 0 1.6.8 3.1 2 3.9-.7 0-1.4-.2-2-.5 0 2.3 1.7 4.2 3.8 4.7-.4.1-.9.2-1.3.2-.3 0-.6 0-.9-.1.6 1.9 2.4 3.3 4.5 3.4A9 9 0 0 1 1 19.6 12.7 12.7 0 0 0 7.9 22c7.6 0 11.8-6.3 11.8-11.8v-.5c.8-.6 1.5-1.4 2-2.3z"/></svg>`
    };
    if (icons[name]) return icons[name];
    if (icons[name?.toLowerCase?.()]) return icons[name.toLowerCase()];
    return icons["external"];
  }

  async function main() {
    const data = await loadData();
    initTheme(data.site?.theme || "system");

    renderIdentity(data);
    renderAbout(data.profile);
    renderSocialLinks(data.social);
    renderProjects(data.projects);
    renderCV(data.cv);
    renderGithubSubtitle(data.github?.username);

    const repos = await fetchGithubRepos(data.github);
    state.githubRepos = repos;
    renderGithubRepos(repos);
  }

  window.addEventListener("DOMContentLoaded", () => {
    main().catch((err) => {
      console.error(err);
      const root = selectOne("main");
      const notice = document.createElement("div");
      notice.className = "wrapper notice";
      notice.textContent = "There was a problem loading the site content.";
      root.prepend(notice);
    });
  });
})();

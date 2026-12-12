/**
 * Public GitHub REST API integration with localStorage caching and static fallback.
 * Strictly avoids unsafe HTML injection and never stores or exposes credentials.
 */

import { PORTFOLIO_DATA } from "./portfolio-data.js";
import { isSafeExternalUrl } from "./navigation.js";

const GITHUB_USER = "thisismugil";
const CACHE_KEY = "mg_portfolio_github_cache_v1";
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes
const EXCLUDED_REPO_NAMES = new Set(["thisismugil", "Oprel", "leetcode-company-wise-problems"]);

function createEl(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function formatDate(isoString) {
  if (!isoString) return "Unavailable";
  const d = new Date(isoString);
  if (Number.isNaN(d.getTime())) return "Unavailable";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short" });
}

function readCache() {
  try {
    const raw = localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !parsed.timestamp || !parsed.profile || !Array.isArray(parsed.repos)) {
      return null;
    }
    if (Date.now() - parsed.timestamp > CACHE_TTL_MS) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function writeCache(profile, repos) {
  try {
    localStorage.setItem(
      CACHE_KEY,
      JSON.stringify({
        timestamp: Date.now(),
        profile,
        repos,
      })
    );
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

function filterMeaningfulRepos(repos) {
  if (!Array.isArray(repos)) return [];
  return repos
    .filter((repo) => {
      if (!repo || !repo.name) return false;
      if (repo.fork) return false;
      if (EXCLUDED_REPO_NAMES.has(repo.name)) return false;
      if (typeof repo.size === "number" && repo.size === 0) return false;
      return true;
    })
    .slice(0, 9);
}

function renderProfileBar(container, profile) {
  container.replaceChildren();
  const stats = [
    { label: "GitHub Handle", value: `@${profile.login || GITHUB_USER}` },
    { label: "Public Repositories", value: String(profile.public_repos ?? "—") },
    { label: "Followers", value: String(profile.followers ?? "—") },
    { label: "Location", value: profile.location || "Coimbatore" },
  ];

  stats.forEach((item) => {
    const cell = createEl("div", "bg-brand-beige/65 p-5 space-y-1");
    cell.appendChild(createEl("p", "font-mono text-[11px] uppercase tracking-[0.16em] text-brand-muted", item.label));
    cell.appendChild(createEl("p", "text-lg sm:text-xl font-bold text-brand-ink", item.value));
    container.appendChild(cell);
  });
}

function renderRepoGrid(container, repos) {
  container.replaceChildren();

  if (!repos.length) {
    container.appendChild(
      createEl(
        "div",
        "col-span-full bg-brand-canvas p-8 font-mono text-xs text-brand-muted",
        "No public repositories available to display."
      )
    );
    return;
  }

  repos.forEach((repo) => {
    const card = createEl(
      "article",
      "bg-brand-canvas p-6 flex flex-col justify-between space-y-4 hover:bg-brand-beige/60 transition-colors"
    );

    const top = createEl("div", "space-y-2.5");
    const headRow = createEl("div", "flex items-center justify-between gap-2");
    headRow.appendChild(
      createEl(
        "span",
        "font-mono text-[11px] uppercase tracking-wider text-brand-accent font-medium",
        repo.language || "Multi-Language"
      )
    );
    headRow.appendChild(
      createEl("span", "font-mono text-[11px] text-brand-muted", `Updated ${formatDate(repo.updated_at)}`)
    );
    top.appendChild(headRow);

    top.appendChild(createEl("h3", "text-lg font-bold text-brand-ink tracking-tight", repo.name));
    top.appendChild(
      createEl(
        "p",
        "text-sm text-[#3D3A34] leading-relaxed",
        repo.description || "Public engineering repository on GitHub."
      )
    );

    const bottom = createEl("div", "pt-4 border-t border-brand-border flex items-center justify-between gap-3");
    const metrics = createEl("div", "flex items-center gap-4 font-mono text-xs text-brand-muted");
    metrics.appendChild(createEl("span", "", `★ ${repo.stargazers_count ?? 0}`));
    metrics.appendChild(createEl("span", "", `Forks: ${repo.forks_count ?? 0}`));
    bottom.appendChild(metrics);

    if (isSafeExternalUrl(repo.html_url)) {
      const link = createEl(
        "a",
        "font-mono text-xs uppercase tracking-wider text-brand-accent hover:text-brand-ink inline-flex items-center gap-1 transition-colors font-medium",
        "Repo"
      );
      link.href = repo.html_url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      const icon = document.createElement("iconify-icon");
      icon.setAttribute("icon", "lucide:arrow-up-right");
      icon.setAttribute("width", "13");
      icon.setAttribute("height", "13");
      icon.setAttribute("aria-hidden", "true");
      link.appendChild(icon);
      bottom.appendChild(link);
    }

    card.appendChild(top);
    card.appendChild(bottom);
    container.appendChild(card);
  });
}

function renderLoadingState(profileBar, repoGrid) {
  profileBar.replaceChildren();
  for (let i = 0; i < 4; i++) {
    const skel = createEl("div", "bg-brand-beige/65 p-5 space-y-2 animate-pulse");
    skel.appendChild(createEl("div", "h-3 w-24 bg-brand-sand"));
    skel.appendChild(createEl("div", "h-6 w-20 bg-brand-sand"));
    profileBar.appendChild(skel);
  }
  repoGrid.replaceChildren();
  for (let i = 0; i < 6; i++) {
    const skel = createEl("div", "bg-brand-canvas p-6 space-y-3 animate-pulse");
    skel.appendChild(createEl("div", "h-3 w-28 bg-brand-sand"));
    skel.appendChild(createEl("div", "h-5 w-40 bg-brand-sand"));
    skel.appendChild(createEl("div", "h-12 w-full bg-brand-beige"));
    repoGrid.appendChild(skel);
  }
}

export async function initGitHub() {
  const profileBar = document.getElementById("githubProfileBar");
  const repoGrid = document.getElementById("githubRepoGrid");
  const sourceBadge = document.getElementById("githubSourceBadge");

  if (!profileBar || !repoGrid || !sourceBadge) return;

  // Check localStorage cache first
  const cached = readCache();
  if (cached) {
    const cachedAt = new Date(cached.timestamp).toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
    sourceBadge.textContent = `Cached GitHub Data (${cachedAt})`;
    renderProfileBar(profileBar, cached.profile);
    renderRepoGrid(repoGrid, filterMeaningfulRepos(cached.repos));
    return;
  }

  renderLoadingState(profileBar, repoGrid);

  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=100`),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded with ${userRes.status}/${reposRes.status}`);
    }

    const profile = await userRes.json();
    const repos = await reposRes.json();

    writeCache(profile, repos);
    sourceBadge.textContent = "Live GitHub REST API";
    renderProfileBar(profileBar, profile);
    renderRepoGrid(repoGrid, filterMeaningfulRepos(repos));
  } catch {
    sourceBadge.textContent = "Cached Static Snapshot (API Unavailable)";
    renderProfileBar(profileBar, PORTFOLIO_DATA.githubFallback.profile);
    renderRepoGrid(repoGrid, filterMeaningfulRepos(PORTFOLIO_DATA.githubFallback.repos));
  }
}

/**
 * Main Application Entry Point
 * Hydrates static-data-driven sections and initializes interactive controllers.
 */

import { PORTFOLIO_DATA } from "./portfolio-data.js";
import { initNavigation } from "./navigation.js";
import { initProjects } from "./projects.js";
import { initMilestonesSlider } from "./slider.js";
import { initGitHub } from "./github.js";
import { initAnimations, initShowcaseLightbox } from "./animations.js";

function createEl(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function renderDomains(openExplorer) {
  const container = document.getElementById("domainsGrid");
  if (!container) return;
  container.replaceChildren();

  PORTFOLIO_DATA.domains.forEach((domain) => {
    const card = createEl(
      "button",
      "group relative min-h-[380px] sm:min-h-[430px] bg-brand-beige text-left overflow-hidden flex flex-col justify-between p-6 sm:p-8 focus-visible:outline-none"
    );
    card.type = "button";
    card.setAttribute("aria-label", `${domain.title} — Open projects filtered by ${domain.filterKey}`);

    const img = document.createElement("img");
    img.src = domain.image;
    img.alt = domain.alt;
    img.width = 800;
    img.height = 1000;
    img.loading = "lazy";
    img.decoding = "async";
    img.className =
      "absolute inset-0 w-full h-full object-cover opacity-75 group-hover:scale-105 group-hover:opacity-95 transition-all duration-700";
    card.appendChild(img);

    const overlay = createEl(
      "div",
      "absolute inset-0 bg-gradient-to-t from-brand-canvas via-brand-canvas/75 to-brand-beige/25 pointer-events-none"
    );
    card.appendChild(overlay);

    const topRow = createEl("div", "relative z-10 flex items-center justify-between w-full");
    topRow.appendChild(
      createEl("span", "font-mono text-xs uppercase tracking-[0.2em] text-brand-accent font-medium", `DOMAIN // ${domain.index}`)
    );
    const arrow = document.createElement("iconify-icon");
    arrow.setAttribute("icon", "lucide:arrow-up-right");
    arrow.setAttribute("width", "18");
    arrow.setAttribute("height", "18");
    arrow.setAttribute("aria-hidden", "true");
    arrow.className =
      "text-brand-muted group-hover:text-brand-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300";
    topRow.appendChild(arrow);

    const bottom = createEl(
      "div",
      "relative z-10 space-y-3 group-hover:-translate-y-1 transition-transform duration-300"
    );
    bottom.appendChild(
      createEl("h3", "text-2xl font-bold uppercase tracking-tight text-brand-ink", domain.title)
    );
    bottom.appendChild(
      createEl("p", "text-sm text-[#3D3A34] leading-relaxed", domain.summary)
    );

    card.appendChild(topRow);
    card.appendChild(bottom);

    card.addEventListener("click", () => {
      if (typeof openExplorer === "function") {
        openExplorer(card, domain.filterKey);
      }
    });

    container.appendChild(card);
  });
}

function renderExpertise() {
  const container = document.getElementById("expertiseGrid");
  if (!container) return;
  container.replaceChildren();

  PORTFOLIO_DATA.expertise.forEach((item) => {
    const card = createEl(
      "article",
      "bg-brand-canvas p-6 sm:p-7 flex flex-col justify-between space-y-6 hover:bg-brand-beige/60 transition-colors reveal-on-scroll"
    );

    const top = createEl("div", "space-y-4");
    const header = createEl("div", "flex items-center justify-between gap-2");

    const iconBox = createEl(
      "span",
      "w-10 h-10 border border-brand-border bg-brand-beige flex items-center justify-center text-brand-accent"
    );
    const icon = document.createElement("iconify-icon");
    icon.setAttribute("icon", item.icon);
    icon.setAttribute("width", "18");
    icon.setAttribute("height", "18");
    icon.setAttribute("aria-hidden", "true");
    iconBox.appendChild(icon);
    header.appendChild(iconBox);

    const rightMeta = createEl("div", "flex items-center gap-2");
    if (item.highlight) {
      const star = document.createElement("iconify-icon");
      star.setAttribute("icon", "lucide:sparkle");
      star.setAttribute("width", "14");
      star.setAttribute("height", "14");
      star.setAttribute("aria-hidden", "true");
      star.className = "text-brand-accent";
      rightMeta.appendChild(star);
    }
    rightMeta.appendChild(createEl("span", "font-mono text-[11px] text-brand-muted", item.code));
    header.appendChild(rightMeta);

    top.appendChild(header);
    top.appendChild(createEl("h3", "text-lg font-bold tracking-tight text-brand-ink", item.title));
    top.appendChild(createEl("p", "text-sm text-[#3D3A34] leading-relaxed", item.description));

    const tags = createEl("div", "flex flex-wrap gap-1.5 pt-2 border-t border-brand-border");
    item.tags.forEach((t) => {
      tags.appendChild(
        createEl("span", "font-mono text-[11px] px-2 py-0.5 border border-brand-border bg-brand-beige/55 text-brand-muted", t)
      );
    });

    card.appendChild(top);
    card.appendChild(tags);
    container.appendChild(card);
  });
}

function renderExperience() {
  const container = document.getElementById("experienceTimeline");
  if (!container) return;
  container.replaceChildren();

  PORTFOLIO_DATA.experience.forEach((exp) => {
    const row = createEl(
      "article",
      "grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 hover:bg-brand-beige/45 transition-colors reveal-on-scroll"
    );

    const left = createEl("div", "lg:col-span-4 space-y-2");
    const periodRow = createEl("div", "flex flex-wrap items-center gap-2");
    periodRow.appendChild(
      createEl("span", "font-mono text-xs uppercase tracking-[0.18em] text-brand-accent font-medium", `${exp.index} // ${exp.period}`)
    );
    if (exp.current) {
      periodRow.appendChild(
        createEl(
          "span",
          "font-mono text-[10px] uppercase tracking-wider px-2 py-0.5 bg-emerald-100 text-emerald-800 border border-emerald-300",
          "Current"
        )
      );
    }
    left.appendChild(periodRow);
    left.appendChild(createEl("p", "font-mono text-xs text-brand-muted", exp.location));

    const right = createEl("div", "lg:col-span-8 space-y-3");
    const titleWrap = createEl("div", "space-y-1");
    titleWrap.appendChild(createEl("h3", "text-xl sm:text-2xl font-bold text-brand-ink", `${exp.organization} — ${exp.role}`));
    if (exp.linkedinNote) {
      titleWrap.appendChild(createEl("p", "font-mono text-xs text-brand-muted", exp.linkedinNote));
    }
    right.appendChild(titleWrap);

    const list = createEl("ul", "space-y-2 text-sm sm:text-base text-[#3D3A34]");
    exp.highlights.forEach((point) => {
      const li = createEl("li", "flex items-start gap-2.5");
      li.appendChild(createEl("span", "text-brand-accent font-mono mt-1", "—"));
      li.appendChild(createEl("span", "leading-relaxed", point));
      list.appendChild(li);
    });
    right.appendChild(list);

    row.appendChild(left);
    row.appendChild(right);
    container.appendChild(row);
  });
}

function renderCredentials() {
  const container = document.getElementById("credentialsGrid");
  if (!container) return;
  container.replaceChildren();

  PORTFOLIO_DATA.credentials.forEach((cred) => {
    const card = createEl(
      "article",
      "group bg-brand-canvas p-6 sm:p-8 flex flex-col justify-between space-y-5 hover:bg-brand-beige/60 transition-colors reveal-on-scroll"
    );

    const top = createEl("div", "space-y-3");
    const head = createEl("div", "flex items-center justify-between gap-2");
    head.appendChild(
      createEl("span", "font-mono text-[11px] uppercase tracking-[0.18em] text-brand-accent font-medium", `${cred.index} // ${cred.type}`)
    );
    head.appendChild(
      createEl("span", "font-mono text-[11px] px-2 py-0.5 border border-brand-border bg-brand-beige text-brand-ink", cred.status)
    );
    top.appendChild(head);

    top.appendChild(
      createEl("h3", "text-lg sm:text-xl font-bold tracking-tight text-brand-ink group-hover:text-brand-accent transition-colors duration-300", cred.title)
    );
    top.appendChild(createEl("p", "font-mono text-xs text-brand-muted", cred.meta));
    top.appendChild(createEl("p", "text-sm text-[#3D3A34] leading-relaxed", cred.detail));

    card.appendChild(top);
    container.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const { openExplorer } = initProjects();
  renderDomains(openExplorer);
  renderExpertise();
  renderExperience();
  renderCredentials();
  initNavigation({ onOpenExplorer: openExplorer });
  initMilestonesSlider();
  initShowcaseLightbox();
  initAnimations();
  initGitHub();
});

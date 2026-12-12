/**
 * Professional Milestones 5-item slider preserving Kanvas V7 transition architecture.
 */

import { PORTFOLIO_DATA } from "./portfolio-data.js";

function createEl(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

export function initMilestonesSlider() {
  const container = document.getElementById("milestonesContainer");
  const viewport = document.getElementById("milestonesViewport");
  const nav = document.getElementById("milestonesNav");
  const prevBtn = document.getElementById("milestonePrev");
  const nextBtn = document.getElementById("milestoneNext");

  if (!container || !viewport || !nav) return;

  const milestones = PORTFOLIO_DATA.milestones;
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let currentIndex = 0;
  let autoCycleTimer = null;
  let isPaused = false;

  viewport.replaceChildren();
  nav.replaceChildren();

  const slideElements = [];
  const navButtons = [];

  milestones.forEach((item, index) => {
    // Slide panel (absolute inset-0, transition-all duration-500)
    const slide = createEl(
      "div",
      `milestone-slide transition-all duration-500 p-6 sm:p-10 flex flex-col justify-between ${
        index === 0 ? "is-active" : ""
      }`
    );
    slide.setAttribute("role", "tabpanel");
    slide.setAttribute("aria-hidden", index === 0 ? "false" : "true");

    const topMeta = createEl("div", "flex flex-wrap items-center justify-between gap-3");
    topMeta.appendChild(
      createEl(
        "span",
        "font-mono text-xs uppercase tracking-[0.2em] text-brand-accent font-medium",
        `MILESTONE ${item.index} // ${item.period}`
      )
    );
    topMeta.appendChild(
      createEl("span", "font-mono text-[11px] uppercase tracking-wider text-brand-muted", item.context)
    );
    slide.appendChild(topMeta);

    const body = createEl("div", "my-auto py-4 space-y-3");
    body.appendChild(
      createEl("h3", "text-2xl sm:text-3xl font-bold tracking-tight text-brand-ink", item.title)
    );
    body.appendChild(
      createEl("p", "text-sm sm:text-base text-[#3D3A34] max-w-3xl leading-relaxed", item.summary)
    );
    slide.appendChild(body);

    viewport.appendChild(slide);
    slideElements.push(slide);

    // Navigation button
    const navBtn = createEl(
      "button",
      `p-4 text-left transition-all duration-500 flex items-center gap-3 ${
        index === 0
          ? "bg-brand-beige text-brand-ink"
          : "bg-brand-canvas text-brand-muted grayscale opacity-70 hover:opacity-100 hover:grayscale-0"
      }`
    );
    navBtn.type = "button";
    navBtn.setAttribute("aria-label", `Milestone ${item.index}: ${item.title}`);
    navBtn.setAttribute("aria-pressed", index === 0 ? "true" : "false");

    const iconBox = createEl(
      "span",
      "w-9 h-9 shrink-0 border border-brand-border bg-brand-canvas flex items-center justify-center text-brand-accent"
    );
    const icon = document.createElement("iconify-icon");
    icon.setAttribute("icon", item.icon);
    icon.setAttribute("width", "16");
    icon.setAttribute("height", "16");
    icon.setAttribute("aria-hidden", "true");
    iconBox.appendChild(icon);

    const textCol = createEl("div", "min-w-0");
    textCol.appendChild(
      createEl("p", "font-mono text-[11px] uppercase tracking-wider text-brand-accent", `${item.index} · ${item.badge}`)
    );
    textCol.appendChild(
      createEl("p", "text-xs font-medium text-brand-ink truncate", item.title)
    );

    navBtn.appendChild(iconBox);
    navBtn.appendChild(textCol);
    navBtn.addEventListener("click", () => goToTestimonial(index));
    nav.appendChild(navBtn);
    navButtons.push(navBtn);
  });

  function goToTestimonial(index) {
    const normalized = ((index % milestones.length) + milestones.length) % milestones.length;
    currentIndex = normalized;

    slideElements.forEach((slide, idx) => {
      const active = idx === normalized;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", active ? "false" : "true");
    });

    navButtons.forEach((btn, idx) => {
      const active = idx === normalized;
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.className = active
        ? "p-4 text-left transition-all duration-500 flex items-center gap-3 bg-brand-beige text-brand-ink"
        : "p-4 text-left transition-all duration-500 flex items-center gap-3 bg-brand-canvas text-brand-muted grayscale opacity-70 hover:opacity-100 hover:grayscale-0";
    });
  }

  // Expose function matching original Kanvas API expectation
  window.goToTestimonial = goToTestimonial;

  prevBtn?.addEventListener("click", () => goToTestimonial(currentIndex - 1));
  nextBtn?.addEventListener("click", () => goToTestimonial(currentIndex + 1));

  container.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goToTestimonial(currentIndex - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goToTestimonial(currentIndex + 1);
    }
  });

  function startAutoCycle() {
    if (prefersReducedMotion || autoCycleTimer) return;
    autoCycleTimer = setInterval(() => {
      if (!isPaused) {
        goToTestimonial(currentIndex + 1);
      }
    }, 5500);
  }

  container.addEventListener("mouseenter", () => {
    isPaused = true;
  });
  container.addEventListener("mouseleave", () => {
    isPaused = false;
  });
  container.addEventListener("focusin", () => {
    isPaused = true;
  });
  container.addEventListener("focusout", () => {
    isPaused = false;
  });

  startAutoCycle();
  return { goToTestimonial };
}

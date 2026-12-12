/**
 * Scroll reveals (IntersectionObserver), Back to Top button, UnicornStudio init,
 * and Behind the Engineering interactive slide-deck lightbox.
 */

import { PORTFOLIO_DATA } from "./portfolio-data.js";
import { openLayer, closeActiveLayer } from "./navigation.js";

function createEl(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

export function initAnimations() {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".reveal-on-scroll");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    targets.forEach((el) => observer.observe(el));
  }

  // Back to Top button when window.scrollY > 300
  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    const toggleBackToTop = () => {
      const visible = window.scrollY > 300;
      backToTopBtn.classList.toggle("opacity-0", !visible);
      backToTopBtn.classList.toggle("pointer-events-none", !visible);
      backToTopBtn.classList.toggle("translate-y-4", !visible);
    };

    window.addEventListener("scroll", toggleBackToTop, { passive: true });
    toggleBackToTop();

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    });
  }

  // UnicornStudio background initialization with resilient fallback
  const initUnicorn = () => {
    try {
      if (window.UnicornStudio && typeof window.UnicornStudio.init === "function") {
        window.UnicornStudio.init();
      }
    } catch {
      // Static architectural fallback remains visible automatically
    }
  };

  if (document.readyState === "complete") {
    initUnicorn();
  } else {
    window.addEventListener("load", initUnicorn, { once: true });
  }
}

export function initShowcaseLightbox() {
  const openBtn = document.getElementById("openShowcaseBtn");
  const modal = document.getElementById("showcaseModal");
  const closeBtn = document.getElementById("closeShowcaseModal");
  const body = document.getElementById("showcaseSlideBody");
  const counter = document.getElementById("showcaseSlideCounter");
  const prevBtn = document.getElementById("showcasePrevBtn");
  const nextBtn = document.getElementById("showcaseNextBtn");

  if (!openBtn || !modal || !body) return;

  const slides = PORTFOLIO_DATA.showcaseSlides;
  let activeSlide = 0;

  function renderSlide(index) {
    activeSlide = ((index % slides.length) + slides.length) % slides.length;
    const slide = slides[activeSlide];

    counter.textContent = `${slide.index} / 0${slides.length}`;
    body.replaceChildren();

    const wrapper = createEl("div", "space-y-6");
    wrapper.appendChild(
      createEl("p", "font-mono text-xs uppercase tracking-[0.2em] text-brand-accent", slide.tag)
    );
    wrapper.appendChild(
      createEl("h4", "text-2xl sm:text-4xl font-bold tracking-tight text-brand-ink", slide.title)
    );
    wrapper.appendChild(
      createEl("p", "text-base text-[#3D3A34] max-w-3xl leading-relaxed", slide.summary)
    );

    const flowGrid = createEl("div", "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border border border-brand-border");
    slide.flow.forEach((step, idx) => {
      const box = createEl("div", "bg-brand-canvas p-4 space-y-1");
      box.appendChild(createEl("p", "font-mono text-[11px] text-brand-accent", `STEP 0${idx + 1}`));
      box.appendChild(createEl("p", "text-sm font-semibold text-brand-ink", step));
      flowGrid.appendChild(box);
    });
    wrapper.appendChild(flowGrid);

    const stackWrap = createEl("div", "flex flex-wrap gap-2 pt-2");
    slide.stack.forEach((item) => {
      stackWrap.appendChild(
        createEl("span", "font-mono text-xs px-3 py-1 border border-brand-border bg-brand-beige text-brand-ink", item)
      );
    });
    wrapper.appendChild(stackWrap);

    body.appendChild(wrapper);
  }

  function hideShowcaseUI() {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    modal.setAttribute("aria-hidden", "true");
  }

  openBtn.addEventListener("click", () => {
    renderSlide(0);
    modal.classList.remove("hidden");
    modal.classList.add("flex");
    modal.setAttribute("aria-hidden", "false");
    openLayer({
      element: modal,
      closeFn: hideShowcaseUI,
      triggerEl: openBtn,
      initialFocusEl: closeBtn,
    });
  });

  closeBtn?.addEventListener("click", () => closeActiveLayer());
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeActiveLayer();
    }
  });

  prevBtn?.addEventListener("click", () => renderSlide(activeSlide - 1));
  nextBtn?.addEventListener("click", () => renderSlide(activeSlide + 1));

  modal.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      renderSlide(activeSlide - 1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      renderSlide(activeSlide + 1);
    }
  });
}

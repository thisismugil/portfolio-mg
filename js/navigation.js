/**
 * Shared accessible dialog, sidebar, focus-trap, and navigation controller.
 */

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"]), iframe';

let activeLayer = null;
let lastFocusedElement = null;

function getFocusableElements(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) => el.offsetParent !== null || el === document.activeElement
  );
}

function handleTrapKeydown(event) {
  if (!activeLayer) return;

  if (event.key === "Escape") {
    event.preventDefault();
    closeActiveLayer();
    return;
  }

  if (event.key === "Tab") {
    const focusables = getFocusableElements(activeLayer.element);
    if (focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }
}

export function closeActiveLayer({ restoreFocus = true } = {}) {
  if (!activeLayer) return;
  const { closeFn } = activeLayer;
  activeLayer = null;
  closeFn();
  document.body.classList.remove("scroll-locked");
  document.removeEventListener("keydown", handleTrapKeydown);

  if (restoreFocus && lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
  lastFocusedElement = null;
}

export function openLayer({ element, closeFn, triggerEl = document.activeElement, initialFocusEl = null }) {
  if (activeLayer && activeLayer.element === element) return;
  if (activeLayer) {
    closeActiveLayer({ restoreFocus: false });
  }

  lastFocusedElement = triggerEl || document.activeElement;
  activeLayer = { element, closeFn };
  document.body.classList.add("scroll-locked");
  document.addEventListener("keydown", handleTrapKeydown);

  requestAnimationFrame(() => {
    const target = initialFocusEl || getFocusableElements(element)[0];
    if (target && typeof target.focus === "function") {
      target.focus();
    }
  });
}

export function isSafeExternalUrl(url) {
  if (typeof url !== "string" || !url.trim()) return false;
  try {
    const parsed = new URL(url, window.location.origin);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function initNavigation({ onOpenExplorer } = {}) {
  const menuToggle = document.getElementById("menuToggle");
  const closeMenuBtn = document.getElementById("closeMenu");
  const navSidebar = document.getElementById("navSidebar");
  const navBackdrop = document.getElementById("navBackdrop");
  const sidebarOpenExplorer = document.getElementById("sidebarOpenExplorer");

  function hideMenuUI() {
    navSidebar.classList.add("-translate-x-full");
    navSidebar.setAttribute("aria-hidden", "true");
    navBackdrop.classList.add("opacity-0", "pointer-events-none");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function openMenu(triggerEl) {
    navSidebar.classList.remove("-translate-x-full");
    navSidebar.setAttribute("aria-hidden", "false");
    navBackdrop.classList.remove("opacity-0", "pointer-events-none");
    menuToggle.setAttribute("aria-expanded", "true");
    openLayer({
      element: navSidebar,
      closeFn: hideMenuUI,
      triggerEl: triggerEl || menuToggle,
      initialFocusEl: closeMenuBtn,
    });
  }

  function closeMenu() {
    if (activeLayer && activeLayer.element === navSidebar) {
      closeActiveLayer();
    } else {
      hideMenuUI();
    }
  }

  menuToggle?.addEventListener("click", () => {
    if (navSidebar.getAttribute("aria-hidden") === "false") {
      closeMenu();
    } else {
      openMenu(menuToggle);
    }
  });

  closeMenuBtn?.addEventListener("click", closeMenu);
  navBackdrop?.addEventListener("click", closeMenu);

  navSidebar?.querySelectorAll("[data-sidebar-link]").forEach((link) => {
    link.addEventListener("click", () => {
      closeActiveLayer({ restoreFocus: false });
    });
  });

  sidebarOpenExplorer?.addEventListener("click", () => {
    closeActiveLayer({ restoreFocus: false });
    if (typeof onOpenExplorer === "function") {
      onOpenExplorer(document.getElementById("explorerToggle"));
    }
  });

  // Resume Viewer Modal
  const resumeModal = document.getElementById("resumeModal");
  const closeResumeModalBtn = document.getElementById("closeResumeModal");

  function hideResumeModalUI() {
    resumeModal.classList.add("hidden");
    resumeModal.classList.remove("flex");
    resumeModal.setAttribute("aria-hidden", "true");
  }

  function openResumeModal(triggerEl) {
    if (activeLayer && activeLayer.element === navSidebar) {
      closeActiveLayer({ restoreFocus: false });
    }
    resumeModal.classList.remove("hidden");
    resumeModal.classList.add("flex");
    resumeModal.setAttribute("aria-hidden", "false");
    openLayer({
      element: resumeModal,
      closeFn: hideResumeModalUI,
      triggerEl,
      initialFocusEl: closeResumeModalBtn,
    });
  }

  document.querySelectorAll("[data-open-resume]").forEach((btn) => {
    btn.addEventListener("click", () => openResumeModal(btn));
  });

  closeResumeModalBtn?.addEventListener("click", () => closeActiveLayer());
  resumeModal?.addEventListener("click", (event) => {
    if (event.target === resumeModal) {
      closeActiveLayer();
    }
  });

  // Copy Email Button
  const copyEmailBtn = document.getElementById("copyEmailBtn");
  const copyEmailLabel = document.getElementById("copyEmailLabel");
  const copyEmailStatus = document.getElementById("copyEmailStatus");

  copyEmailBtn?.addEventListener("click", async () => {
    const email = "mugil1206@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      copyEmailLabel.textContent = "Copied!";
      copyEmailStatus.textContent = "Email address copied to clipboard.";
    } catch {
      copyEmailLabel.textContent = "mugil1206@gmail.com";
      copyEmailStatus.textContent = "Clipboard unavailable. Email: mugil1206@gmail.com";
    }
    setTimeout(() => {
      copyEmailLabel.textContent = "Copy Email";
      copyEmailStatus.textContent = "";
    }, 2400);
  });

  return { openMenu, closeMenu };
}

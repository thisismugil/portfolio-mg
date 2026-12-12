/**
 * Projects, Signature Work, Project Explorer Sidebar, and Case Study Modal controller.
 */

import { PORTFOLIO_DATA } from "./portfolio-data.js";
import { openLayer, closeActiveLayer, isSafeExternalUrl } from "./navigation.js";

function createEl(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

export function initProjects() {
  const signatureContainer = document.getElementById("signatureWorkContainer");
  const additionalGrid = document.getElementById("additionalProjectsGrid");
  const explorerSidebar = document.getElementById("projectExplorerSidebar");
  const explorerBackdrop = document.getElementById("explorerBackdrop");
  const explorerToggle = document.getElementById("explorerToggle");
  const closeExplorerBtn = document.getElementById("closeExplorer");
  const workOpenExplorerBtn = document.getElementById("workOpenExplorerBtn");
  const explorerList = document.getElementById("explorerProjectList");
  const explorerFilterBtns = document.querySelectorAll(".explorer-filter-btn");
  const explorerCountBadge = document.getElementById("explorerCountBadge");

  const projectModal = document.getElementById("projectModal");
  const closeProjectModalBtn = document.getElementById("closeProjectModal");
  const projectModalCategory = document.getElementById("projectModalCategory");
  const projectModalTitle = document.getElementById("projectModalTitle");
  const projectModalBody = document.getElementById("projectModalBody");

  let activeFilter = "All Projects";

  if (explorerCountBadge) {
    explorerCountBadge.textContent = String(PORTFOLIO_DATA.projects.length);
  }

  function hideExplorerUI() {
    explorerSidebar.classList.add("translate-x-full");
    explorerSidebar.setAttribute("aria-hidden", "true");
    explorerBackdrop.classList.add("opacity-0", "pointer-events-none");
    explorerToggle.setAttribute("aria-expanded", "false");
  }

  function openExplorer(triggerEl = explorerToggle, filterOverride = null) {
    if (filterOverride) {
      setExplorerFilter(filterOverride);
    }
    explorerSidebar.classList.remove("translate-x-full");
    explorerSidebar.setAttribute("aria-hidden", "false");
    explorerBackdrop.classList.remove("opacity-0", "pointer-events-none");
    explorerToggle.setAttribute("aria-expanded", "true");
    openLayer({
      element: explorerSidebar,
      closeFn: hideExplorerUI,
      triggerEl,
      initialFocusEl: closeExplorerBtn,
    });
  }

  function closeExplorer() {
    closeActiveLayer();
  }

  function hideProjectModalUI() {
    projectModal.classList.add("hidden");
    projectModal.classList.remove("flex");
    projectModal.setAttribute("aria-hidden", "true");
  }

  function openProjectModal(project, triggerEl) {
    projectModalCategory.textContent = `${project.number} // ${project.category}`;
    projectModalTitle.textContent = project.title;
    projectModalBody.replaceChildren();

    // Header summary + status + stack
    const metaBox = createEl("div", "border border-brand-border bg-brand-beige/65 p-5 space-y-4");
    const topMeta = createEl("div", "flex flex-wrap items-center justify-between gap-2");
    topMeta.appendChild(createEl("span", "font-mono text-xs text-brand-accent font-medium", project.subtitle));
    if (project.status) {
      topMeta.appendChild(
        createEl(
          "span",
          "font-mono text-[11px] uppercase tracking-wider px-2.5 py-1 border border-brand-border bg-brand-canvas text-brand-ink",
          project.status
        )
      );
    }
    metaBox.appendChild(topMeta);
    metaBox.appendChild(createEl("p", "text-sm sm:text-base text-brand-ink leading-relaxed", project.summary));

    if (project.roleNote) {
      metaBox.appendChild(
        createEl(
          "p",
          "font-mono text-xs text-brand-accent border-l-2 border-brand-accent pl-3",
          project.roleNote
        )
      );
    }
    if (project.publicationNote) {
      metaBox.appendChild(
        createEl(
          "p",
          "font-mono text-xs text-brand-accent border-l-2 border-brand-accent pl-3",
          project.publicationNote
        )
      );
    }

    const stackWrap = createEl("div", "flex flex-wrap gap-1.5 pt-1");
    project.stack.forEach((tech) => {
      stackWrap.appendChild(
        createEl(
          "span",
          "font-mono text-[11px] px-2.5 py-1 border border-brand-border bg-brand-canvas text-brand-ink",
          tech
        )
      );
    });
    metaBox.appendChild(stackWrap);
    projectModalBody.appendChild(metaBox);

    // Architecture Flow (if present)
    if (Array.isArray(project.architectureFlow) && project.architectureFlow.length > 0) {
      const flowSection = createEl("div", "space-y-3");
      flowSection.appendChild(
        createEl(
          "h4",
          "font-mono text-xs uppercase tracking-[0.18em] text-brand-accent",
          "Engineering Architecture Flow"
        )
      );
      const flowGrid = createEl(
        "div",
        "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-brand-border border border-brand-border"
      );
      project.architectureFlow.forEach((node) => {
        const cell = createEl("div", "bg-brand-canvas p-4 space-y-1");
        cell.appendChild(createEl("p", "font-mono text-[11px] text-brand-accent", `STAGE ${node.step}`));
        cell.appendChild(createEl("p", "text-sm font-semibold text-brand-ink", node.label));
        cell.appendChild(createEl("p", "text-xs text-brand-muted leading-relaxed", node.detail));
        flowGrid.appendChild(cell);
      });
      flowSection.appendChild(flowGrid);
      projectModalBody.appendChild(flowSection);
    }

    // Structured Case Study Blocks
    if (project.caseStudy) {
      const sections = [
        { label: "Problem Statement", body: project.caseStudy.problem },
        { label: "Proposed Solution", body: project.caseStudy.solution },
        { label: "Implementation Details", body: project.caseStudy.implementation },
        { label: "Technology Choices", body: project.caseStudy.choices },
        { label: "Verified Outcomes", body: project.caseStudy.outcome },
      ];
      const csGrid = createEl("div", "grid grid-cols-1 md:grid-cols-2 gap-px bg-brand-border border border-brand-border");
      sections.forEach((sec, idx) => {
        const card = createEl(
          "div",
          idx === sections.length - 1 ? "md:col-span-2 bg-brand-canvas p-5 space-y-2" : "bg-brand-canvas p-5 space-y-2"
        );
        card.appendChild(
          createEl("h4", "font-mono text-[11px] uppercase tracking-[0.18em] text-brand-accent", sec.label)
        );
        card.appendChild(createEl("p", "text-sm text-[#3D3A34] leading-relaxed", sec.body));
        csGrid.appendChild(card);
      });
      projectModalBody.appendChild(csGrid);
    }

    // Verified External Links
    const validLinks = (project.links || []).filter((l) => isSafeExternalUrl(l.url));
    if (validLinks.length > 0) {
      const linkBar = createEl("div", "flex flex-wrap items-center gap-3 pt-2");
      validLinks.forEach((link) => {
        const a = createEl(
          "a",
          "inline-flex items-center gap-2 px-4 py-2.5 bg-brand-ink text-brand-canvas font-mono text-xs font-semibold uppercase tracking-wider hover:bg-brand-accent transition-colors",
          link.label
        );
        a.href = link.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        const icon = document.createElement("iconify-icon");
        icon.setAttribute("icon", "lucide:arrow-up-right");
        icon.setAttribute("width", "14");
        icon.setAttribute("height", "14");
        icon.setAttribute("aria-hidden", "true");
        a.appendChild(icon);
        linkBar.appendChild(a);
      });
      projectModalBody.appendChild(linkBar);
    }

    projectModal.classList.remove("hidden");
    projectModal.classList.add("flex");
    projectModal.setAttribute("aria-hidden", "false");

    openLayer({
      element: projectModal,
      closeFn: hideProjectModalUI,
      triggerEl,
      initialFocusEl: closeProjectModalBtn,
    });
  }

  function renderSignatureProjects() {
    const featured = PORTFOLIO_DATA.projects.filter((p) => p.featured);
    signatureContainer.replaceChildren();

    featured.forEach((project, idx) => {
      const isReversed = idx % 2 === 1;
      const article = createEl(
        "article",
        "grid grid-cols-1 lg:grid-cols-12 border border-brand-border bg-brand-canvas reveal-on-scroll"
      );

      // Poster column (asymmetric 5/7 split alternating)
      const posterCol = createEl(
        "div",
        `lg:col-span-5 relative min-h-[260px] sm:min-h-[340px] overflow-hidden border-b lg:border-b-0 ${
          isReversed ? "lg:order-2 lg:border-l" : "lg:border-r"
        } border-brand-border bg-brand-beige group`
      );

      const img = document.createElement("img");
      img.src = project.poster;
      img.alt = project.posterAlt;
      img.width = 1200;
      img.height = 900;
      img.loading = "lazy";
      img.decoding = "async";
      img.className =
        "absolute inset-0 w-full h-full object-cover mix-blend-multiply opacity-70 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700";
      posterCol.appendChild(img);

      const posterOverlay = createEl(
        "div",
        "relative z-10 h-full p-6 sm:p-8 flex flex-col justify-between bg-gradient-to-t from-brand-beige via-brand-beige/40 to-transparent"
      );
      const badgeRow = createEl("div", "flex items-center justify-between gap-2");
      badgeRow.appendChild(
        createEl("span", "font-mono text-xs uppercase tracking-[0.2em] text-brand-accent font-medium", `CASE // ${project.number}`)
      );
      badgeRow.appendChild(
        createEl("span", "font-mono text-[11px] uppercase tracking-wider text-brand-ink border border-brand-border px-2.5 py-1 bg-brand-canvas/90", project.status)
      );
      posterOverlay.appendChild(badgeRow);

      const posterFooter = createEl("div", "space-y-1");
      posterFooter.appendChild(
        createEl("p", "font-mono text-[11px] uppercase tracking-[0.18em] text-brand-muted", project.category)
      );
      posterFooter.appendChild(
        createEl("p", "text-2xl sm:text-3xl font-bold uppercase tracking-tight text-brand-ink", project.title)
      );
      posterOverlay.appendChild(posterFooter);
      posterCol.appendChild(posterOverlay);

      // Content column
      const contentCol = createEl(
        "div",
        `lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between space-y-6 ${isReversed ? "lg:order-1" : ""}`
      );

      const topBlock = createEl("div", "space-y-4");
      topBlock.appendChild(
        createEl("p", "font-mono text-xs uppercase tracking-[0.18em] text-brand-muted", project.subtitle)
      );
      topBlock.appendChild(createEl("h3", "text-2xl sm:text-3xl font-bold tracking-tight text-brand-ink", project.title));
      topBlock.appendChild(createEl("p", "text-sm sm:text-base text-[#3D3A34] leading-relaxed", project.summary));

      if (project.publicationNote) {
        topBlock.appendChild(
          createEl(
            "p",
            "font-mono text-xs text-brand-accent border-l-2 border-brand-accent pl-3 py-0.5",
            project.publicationNote
          )
        );
      }

      if (project.roleNote) {
        topBlock.appendChild(
          createEl(
            "p",
            "font-mono text-xs text-brand-accent border-l-2 border-brand-accent pl-3 py-0.5",
            project.roleNote
          )
        );
      }

      // Architecture pipeline preview for EnterpriseGPT
      if (project.id === "enterprisegpt" && Array.isArray(project.architectureFlow)) {
        const flowBox = createEl("div", "border border-brand-border bg-brand-beige/60 p-4 space-y-2");
        flowBox.appendChild(
          createEl("p", "font-mono text-[11px] uppercase tracking-[0.16em] text-brand-accent", "RAG Pipeline Architecture")
        );
        const flowTrack = createEl("div", "flex flex-wrap items-center gap-2 font-mono text-[11px] text-brand-ink");
        project.architectureFlow.forEach((step, i) => {
          flowTrack.appendChild(
            createEl("span", "px-2 py-1 border border-brand-border bg-brand-canvas", step.label)
          );
          if (i < project.architectureFlow.length - 1) {
            flowTrack.appendChild(createEl("span", "text-brand-accent", "→"));
          }
        });
        flowBox.appendChild(flowTrack);
        topBlock.appendChild(flowBox);
      }

      const techList = createEl("div", "flex flex-wrap gap-1.5 pt-1");
      project.stack.forEach((tech) => {
        techList.appendChild(
          createEl("span", "font-mono text-[11px] px-2.5 py-1 border border-brand-border bg-brand-beige/70 text-brand-ink", tech)
        );
      });
      topBlock.appendChild(techList);

      const actionBar = createEl("div", "pt-4 border-t border-brand-border flex flex-wrap items-center gap-3");
      const caseBtn = createEl(
        "button",
        "inline-flex items-center gap-2 px-5 py-2.5 bg-brand-ink text-brand-canvas font-mono text-xs font-semibold uppercase tracking-[0.14em] hover:bg-brand-accent transition-colors",
        "Inspect Case Study"
      );
      caseBtn.type = "button";
      caseBtn.addEventListener("click", () => openProjectModal(project, caseBtn));
      actionBar.appendChild(caseBtn);

      (project.links || [])
        .filter((l) => isSafeExternalUrl(l.url))
        .forEach((link) => {
          const ext = createEl(
            "a",
            "inline-flex items-center gap-1.5 px-4 py-2.5 border border-brand-border bg-brand-beige hover:border-brand-accent hover:text-brand-accent font-mono text-xs uppercase tracking-[0.12em] text-brand-ink transition-colors",
            link.label
          );
          ext.href = link.url;
          ext.target = "_blank";
          ext.rel = "noopener noreferrer";
          const icon = document.createElement("iconify-icon");
          icon.setAttribute("icon", "lucide:arrow-up-right");
          icon.setAttribute("width", "14");
          icon.setAttribute("height", "14");
          icon.setAttribute("aria-hidden", "true");
          ext.appendChild(icon);
          actionBar.appendChild(ext);
        });

      contentCol.appendChild(topBlock);
      contentCol.appendChild(actionBar);

      article.appendChild(posterCol);
      article.appendChild(contentCol);
      signatureContainer.appendChild(article);
    });
  }

  function renderAdditionalProjects() {
    const others = PORTFOLIO_DATA.projects.filter((p) => !p.featured);
    additionalGrid.replaceChildren();

    others.forEach((project) => {
      const card = createEl(
        "article",
        "bg-brand-canvas p-6 sm:p-8 flex flex-col justify-between space-y-5 hover:bg-brand-beige/60 transition-colors reveal-on-scroll"
      );

      const top = createEl("div", "space-y-3");
      const header = createEl("div", "flex items-center justify-between gap-2");
      header.appendChild(createEl("span", "font-mono text-xs text-brand-accent font-medium", `${project.number} // ${project.subtitle}`));
      header.appendChild(createEl("span", "font-mono text-[11px] text-brand-muted", project.status));
      top.appendChild(header);

      top.appendChild(createEl("h4", "text-xl font-bold tracking-tight text-brand-ink", project.title));
      top.appendChild(createEl("p", "font-mono text-[11px] uppercase tracking-wider text-brand-muted", project.category));
      top.appendChild(createEl("p", "text-sm text-[#3D3A34] leading-relaxed", project.summary));

      const stackWrap = createEl("div", "flex flex-wrap gap-1.5 pt-1");
      project.stack.slice(0, 5).forEach((tech) => {
        stackWrap.appendChild(
          createEl("span", "font-mono text-[11px] px-2 py-0.5 border border-brand-border bg-brand-beige/55 text-brand-ink", tech)
        );
      });
      top.appendChild(stackWrap);

      const footer = createEl("div", "pt-4 border-t border-brand-border flex flex-wrap items-center justify-between gap-3");
      const detailBtn = createEl(
        "button",
        "font-mono text-xs uppercase tracking-wider text-brand-accent hover:text-brand-ink inline-flex items-center gap-1.5 transition-colors font-medium",
        "Architecture & Case Study"
      );
      detailBtn.type = "button";
      detailBtn.addEventListener("click", () => openProjectModal(project, detailBtn));
      footer.appendChild(detailBtn);

      const primaryLink = (project.links || []).find((l) => isSafeExternalUrl(l.url));
      if (primaryLink) {
        const repoLink = createEl(
          "a",
          "font-mono text-xs uppercase tracking-wider text-brand-ink hover:text-brand-accent inline-flex items-center gap-1 transition-colors",
          "GitHub"
        );
        repoLink.href = primaryLink.url;
        repoLink.target = "_blank";
        repoLink.rel = "noopener noreferrer";
        const icon = document.createElement("iconify-icon");
        icon.setAttribute("icon", "lucide:arrow-up-right");
        icon.setAttribute("width", "13");
        icon.setAttribute("height", "13");
        icon.setAttribute("aria-hidden", "true");
        repoLink.appendChild(icon);
        footer.appendChild(repoLink);
      }

      card.appendChild(top);
      card.appendChild(footer);
      additionalGrid.appendChild(card);
    });
  }

  function renderExplorerList() {
    const filtered =
      activeFilter === "All Projects"
        ? PORTFOLIO_DATA.projects
        : PORTFOLIO_DATA.projects.filter((p) => p.explorerCategories.includes(activeFilter));

    explorerList.replaceChildren();

    if (filtered.length === 0) {
      explorerList.appendChild(
        createEl("p", "p-6 font-mono text-xs text-brand-muted", "No projects match the selected filter.")
      );
      return;
    }

    filtered.forEach((project) => {
      const item = createEl("div", "p-5 hover:bg-brand-beige/60 transition-colors space-y-3");
      const row = createEl("div", "flex items-start justify-between gap-2");
      row.appendChild(
        createEl("span", "font-mono text-[11px] uppercase tracking-wider text-brand-accent", `${project.number} · ${project.category}`)
      );
      item.appendChild(row);

      item.appendChild(createEl("h3", "text-base font-bold text-brand-ink", project.title));
      item.appendChild(createEl("p", "text-xs text-brand-muted leading-relaxed", project.summary));

      const stack = createEl("div", "flex flex-wrap gap-1");
      project.stack.slice(0, 4).forEach((tech) => {
        stack.appendChild(
          createEl("span", "font-mono text-[10px] px-2 py-0.5 border border-brand-border bg-brand-beige/60 text-brand-ink", tech)
        );
      });
      item.appendChild(stack);

      const actions = createEl("div", "flex flex-wrap items-center gap-3 pt-1");
      const openBtn = createEl(
        "button",
        "font-mono text-[11px] uppercase tracking-wider text-brand-accent hover:underline font-medium",
        "Case Study →"
      );
      openBtn.type = "button";
      openBtn.addEventListener("click", () => {
        openProjectModal(project, openBtn);
      });
      actions.appendChild(openBtn);

      const firstLink = (project.links || []).find((l) => isSafeExternalUrl(l.url));
      if (firstLink) {
        const ext = createEl(
          "a",
          "font-mono text-[11px] uppercase tracking-wider text-brand-ink hover:text-brand-accent",
          firstLink.label
        );
        ext.href = firstLink.url;
        ext.target = "_blank";
        ext.rel = "noopener noreferrer";
        actions.appendChild(ext);
      }

      item.appendChild(actions);
      explorerList.appendChild(item);
    });
  }

  function setExplorerFilter(filterName) {
    activeFilter = filterName;
    explorerFilterBtns.forEach((btn) => {
      const isSelected = btn.dataset.filter === filterName;
      btn.className = isSelected
        ? "explorer-filter-btn px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border border-brand-ink bg-brand-ink text-brand-canvas font-semibold transition-colors"
        : "explorer-filter-btn px-2.5 py-1.5 font-mono text-[11px] uppercase tracking-wider border border-brand-border bg-brand-beige text-brand-ink hover:border-brand-accent hover:text-brand-accent transition-colors";
    });
    renderExplorerList();
  }

  explorerFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => setExplorerFilter(btn.dataset.filter));
  });

  explorerToggle?.addEventListener("click", () => openExplorer(explorerToggle));
  workOpenExplorerBtn?.addEventListener("click", () => openExplorer(workOpenExplorerBtn));
  closeExplorerBtn?.addEventListener("click", closeExplorer);
  explorerBackdrop?.addEventListener("click", closeExplorer);

  closeProjectModalBtn?.addEventListener("click", () => closeActiveLayer());
  projectModal?.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      closeActiveLayer();
    }
  });

  renderSignatureProjects();
  renderAdditionalProjects();
  renderExplorerList();

  return { openExplorer };
}

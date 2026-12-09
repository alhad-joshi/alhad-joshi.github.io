(() => {
  "use strict";

  const blueprints = {
    "cve-agent": {
      title: "Autonomous AI Security & CVE Patching Agent",
      kicker: "UBS · APPLIED AI ENGINEERING",
      subtitle: "Custom MCP integration with Sonatype Nexus IQ for dependency resolution and vulnerability-remediation workflows.",
      nodes: [
        { title: "Engineering request", label: "Developer / engineering workflow", body: "An engineering request initiates dependency resolution or vulnerability-remediation work. This view abstracts the workflow rather than exposing internal repository or pipeline details." },
        { title: "AI workflow", label: "Task orchestration", body: "The AI-enabled workflow coordinates the remediation task and uses structured capabilities rather than treating the full engineering environment as unstructured prompt input." },
        { title: "Custom MCP server", label: "Tools and integration boundary", body: "The custom Model Context Protocol server exposes the engineering capabilities needed by the workflow and integrates with the dependency intelligence platform." },
        { title: "Sonatype Nexus IQ", label: "Dependency and vulnerability intelligence", body: "Nexus IQ supplies dependency and vulnerability information used to support resolution and CVE patching." },
        { title: "Remediation workflow", label: "Patch and engineering validation", body: "The workflow supports dependency resolution and patching activities. The CV states that manual vulnerability-remediation effort was reduced by 90%." }
      ],
      outcome: "Reduced manual vulnerability-remediation effort by 90%."
    },
    "audit-trail": {
      title: "Central Business Audit Trail & CID Services",
      kicker: "CREDIT SUISSE · COMPLIANCE & RISK",
      subtitle: "Reusable libraries and a central microservice for business audit submissions, shared CID handling and archival.",
      nodes: [
        { title: "Compliance & Risk applications", label: "Consuming systems", body: "Applications across the division produce business events that need to be recorded in an auditable way." },
        { title: "Common libraries", label: "Reusable integration layer", body: "Shared libraries provide a consistent integration path so individual applications do not each implement the same audit-submission and compliance plumbing." },
        { title: "Business audit trail service", label: "Central microservice", body: "The business-audit-trail-service receives business audit-trail records, including CID, from consuming systems." },
        { title: "CID handling & archival", label: "Shared enterprise capability", body: "CID handling and archival are managed centrally, rather than requiring every consuming application to recreate these capabilities independently." }
      ],
      outcome: "A reusable audit-trail capability for the wider Compliance & Risk division."
    },
    "f2b": {
      title: "Front-to-Back Temenos T24 Integration",
      kicker: "CREDIT SUISSE · WEALTH MANAGEMENT",
      subtitle: "A Java-based F2B component synchronised data between Credit Suisse's custom Front system and Temenos T24 as the Back system.",
      nodes: [
        { title: "CS Front system", label: "Custom front-office system", body: "Credit Suisse's custom Front system is the source side of the synchronisation flow." },
        { title: "F2B component", label: "Developed integration component", body: "The component developed to synchronise data between the custom Front system and the Back system." },
        { title: "Temenos Java interface", label: "Vendor-provided Java integration interface", body: "The integration uses Temenos' Java interface. The work was to build the F2B integration component—not to modify Temenos T24 internals." },
        { title: "Temenos T24", label: "Back / core-banking platform", body: "Temenos T24 is the Back system in this Front-to-Back integration context." }
      ],
      outcome: "Connected the custom Front system with Temenos T24 through a Java-based integration boundary."
    },
    "lgtm": {
      title: "OpenTelemetry & LGTM Automated Onboarding",
      kicker: "UBS · PLATFORM OBSERVABILITY",
      subtitle: "Customised Ansible automation and OpenTelemetry conventions for repeatable application onboarding to the open-source LGTM stack.",
      nodes: [
        { title: "Java applications", label: "Services to observe", body: "Application services need consistent instrumentation and onboarding to emit useful logs, metrics and traces." },
        { title: "OpenTelemetry", label: "Instrumentation and OTLP", body: "OpenTelemetry provides a consistent approach to generating and exporting telemetry signals." },
        { title: "Collector layer", label: "Alloy / OTel Collector", body: "A collector layer receives and routes telemetry to the appropriate backends. The exact deployment can vary by application and environment." },
        { title: "LGTM stack", label: "Loki · Grafana · Tempo · Mimir", body: "The open-source stack provides log, metric and trace storage and visualisation capabilities." },
        { title: "Ansible onboarding", label: "Repeatable automation", body: "Customised Ansible playbooks help standardise application onboarding and reduce repeated manual setup." }
      ],
      outcome: "Helped replace expensive proprietary monitoring licences with an automated open-source observability path."
    },
    "flowable": {
      title: "Flowable BPM Case Lifecycle & Test Transformation",
      kicker: "CREDIT SUISSE · NON-FINANCIAL RISK",
      subtitle: "Technical governance and automated testing for a Flowable BPM platform orchestrating Non-Financial Risk and Incident lifecycles.",
      nodes: [
        { title: "Risk & incident intake", label: "Business case entry", body: "Non-Financial Risk and Incident cases enter a structured lifecycle for handling and tracking." },
        { title: "Flowable BPM", label: "Case lifecycle orchestration", body: "The Flowable BPM platform orchestrates the case and incident lifecycles across the business process." },
        { title: "Java services", label: "Application capabilities", body: "Java application components support the platform and its surrounding integrations." },
        { title: "Automated test discipline", label: "Quality and release confidence", body: "Automated testing was established in an existing codebase. Within eight months, coverage moved from 0% to 44% line and 66% class coverage." }
      ],
      outcome: "Established automated testing discipline and reduced post-release defects."
    },
    "options-routing": {
      title: "Sub-Millisecond Options Routing Engine",
      kicker: "CITIBANK · INVESTMENT BANKING",
      subtitle: "High-throughput Java components using 29West / LBM messaging and lock-free concurrency techniques.",
      nodes: [
        { title: "Options order flow", label: "Incoming trading activity", body: "Orders enter the routing workflow and need to be handled within demanding latency expectations." },
        { title: "Java routing engine", label: "Low-latency processing", body: "Java components implement routing logic with attention to contention, throughput and predictable execution." },
        { title: "29West / LBM", label: "Ultra-low-latency messaging", body: "29West / LBM messaging supports communication between components in the routing infrastructure." },
        { title: "Downstream destinations", label: "Routing outcomes", body: "The engine routes options flow to downstream destinations. The service operated against sub-millisecond p99 latency expectations." }
      ],
      outcome: "Built and supported low-latency routing infrastructure under sub-millisecond p99 service-level expectations."
    },
    "loan-platform": {
      title: "Loan & Mortgage Platform Modernisation",
      kicker: "UBS · JAVA BACKEND ENGINEERING",
      subtitle: "Wealth Management loan and mortgage services moving from legacy mainframe platforms towards in-house Spring Boot microservices on Azure.",
      nodes: [
        { title: "Loan & mortgage capabilities", label: "Wealth Management", body: "Existing wealth-management loan and mortgage capabilities are the business services being modernised." },
        { title: "Spring Boot microservices", label: "In-house Java services", body: "The target application layer uses in-house Spring Boot microservices. The work includes hands-on Java backend engineering." },
        { title: "Azure platform", label: "Cloud runtime", body: "The modernised services are delivered on the Azure platform." },
        { title: "L3 support & RCA", label: "Production engineering", body: "Developer-layer L3 production support and root-cause analysis are part of the engineering responsibilities." }
      ],
      outcome: "Contributed to modernising wealth-management loan and mortgage services with in-house Java microservices."
    }
  };

  const allFilters = [...document.querySelectorAll("[data-filter]")];
  const filterables = [...document.querySelectorAll(".filterable")];
  const timelineLinks = [...document.querySelectorAll(".timeline-link")];
  const timelineCards = [...document.querySelectorAll(".career-card")];
  const blueprintCards = [...document.querySelectorAll("[data-blueprint-card]")];
  const filterStatus = document.getElementById("filter-status");
  const dialog = document.getElementById("architecture-dialog");
  const dialogTitle = document.getElementById("dialog-title");
  const dialogKicker = document.getElementById("dialog-kicker");
  const dialogSubtitle = document.getElementById("dialog-subtitle");
  const dialogBody = document.getElementById("dialog-body");
  const toast = document.getElementById("toast");
  let toastTimer;
  let activeFilter = "all";
  let activeBlueprint = null;
  let selectedNode = 0;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const safeHttpsUrl = value => {
    try { const u = new URL(value); return u.protocol === "https:" ? u.href : ""; }
    catch { return ""; }
  };

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2300);
  }

  function applyFilter(filter) {
    activeFilter = filter;
    allFilters.forEach(button => {
      const selected = button.dataset.filter === filter;
      button.classList.toggle("is-selected", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    filterables.forEach(item => {
      const skills = (item.dataset.skills || "").split(/\s+/).filter(Boolean);
      item.classList.toggle("is-filtered-out", filter !== "all" && !skills.includes(filter));
    });
    timelineLinks.forEach(link => {
      const card = document.getElementById(link.dataset.jump);
      link.hidden = !!(card && card.classList.contains("is-filtered-out"));
    });
    const visibleRoles = timelineCards.filter(item => !item.classList.contains("is-filtered-out")).length;
    const visibleBlueprints = blueprintCards.filter(item => !item.classList.contains("is-filtered-out")).length;
    if (filterStatus) filterStatus.textContent = filter === "all"
      ? `Showing all ${visibleRoles} career milestones and ${visibleBlueprints} architecture blueprints`
      : `Showing ${visibleRoles} career milestones and ${visibleBlueprints} architecture blueprints for this strength`;
    const firstVisibleLink = timelineLinks.find(link => !link.hidden);
    if (firstVisibleLink) setActiveTimeline(firstVisibleLink.dataset.jump);
  }

  function setActiveTimeline(id) {
    timelineLinks.forEach(link => link.classList.toggle("is-active", link.dataset.jump === id));
    timelineCards.forEach(card => card.classList.toggle("is-in-view", card.id === id));
  }

  allFilters.forEach(button => button.addEventListener("click", () => applyFilter(button.dataset.filter)));
  const reset = document.getElementById("reset-filters");
  if (reset) reset.addEventListener("click", () => applyFilter("all"));

  timelineLinks.forEach(link => link.addEventListener("click", event => {
    event.preventDefault();
    const target = document.getElementById(link.dataset.jump);
    if (!target || target.classList.contains("is-filtered-out")) return;
    setActiveTimeline(target.id);
    target.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }));

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      const candidates = entries.filter(entry => entry.isIntersecting && !entry.target.classList.contains("is-filtered-out"));
      if (!candidates.length) return;
      candidates.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
      setActiveTimeline(candidates[0].target.id);
    }, { rootMargin: "-12% 0px -65% 0px", threshold: [0, .2, .4, .6] });
    timelineCards.forEach(card => observer.observe(card));
  }

  function renderBlueprint(id) {
    const blueprint = blueprints[id];
    if (!blueprint) return;
    activeBlueprint = id;
    const selected = blueprint.nodes[selectedNode] || blueprint.nodes[0];
    dialogTitle.textContent = blueprint.title;
    dialogKicker.textContent = blueprint.kicker;
    dialogSubtitle.textContent = blueprint.subtitle;
    dialogBody.innerHTML = `
      <div class="diagram-flow" role="group" aria-label="Select a component in the architecture flow">
        ${blueprint.nodes.map((node, i) => `
          <button class="diagram-node ${i === selectedNode ? "is-selected" : ""}" type="button" data-node-index="${i}" aria-pressed="${i === selectedNode}">
            <span class="diagram-index">COMPONENT ${String(i + 1).padStart(2, "0")}</span>
            <strong>${escapeHtml(node.title)}</strong>
            <small>${escapeHtml(node.label)}</small>
          </button>`).join("")}
      </div>
      <div class="node-inspector" aria-live="polite">
        <span class="micro-label">SELECTED COMPONENT · ${String(selectedNode + 1).padStart(2, "0")}</span>
        <h3>${escapeHtml(selected.title)}</h3>
        <p>${escapeHtml(selected.body)}</p>
      </div>
      <div class="blueprint-outcome"><span class="micro-label">SYSTEM-LEVEL OUTCOME</span><p>${escapeHtml(blueprint.outcome)}</p></div>`;
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    else if (!dialog.open) dialog.setAttribute("open", "open");
  }

  document.querySelectorAll("[data-blueprint]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.blueprint;
    selectedNode = 0;
    renderBlueprint(id);
  }));
  dialogBody.addEventListener("click", event => {
    const button = event.target.closest("[data-node-index]");
    if (!button || !activeBlueprint) return;
    selectedNode = Number(button.dataset.nodeIndex);
    if (Number.isInteger(selectedNode)) renderBlueprint(activeBlueprint);
  });
  dialogBody.addEventListener("keydown", event => {
    const button = event.target.closest("[data-node-index]");
    if (!button || !activeBlueprint || !["ArrowRight", "ArrowLeft"].includes(event.key)) return;
    event.preventDefault();
    const length = blueprints[activeBlueprint].nodes.length;
    selectedNode = (selectedNode + (event.key === "ArrowRight" ? 1 : length - 1)) % length;
    renderBlueprint(activeBlueprint);
    dialogBody.querySelector(`[data-node-index="${selectedNode}"]`)?.focus();
  });

  const closeDialog = document.getElementById("close-dialog");
  if (closeDialog) closeDialog.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  function setView(viewName) {
    const portfolio = document.getElementById("portfolio-view");
    const resume = document.getElementById("resume-view");
    const tabs = [...document.querySelectorAll(".view-tab")];
    const showResume = viewName === "resume";
    portfolio.hidden = showResume;
    resume.hidden = !showResume;
    tabs.forEach(tab => {
      const active = tab.dataset.view === viewName;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }
  document.querySelectorAll(".view-tab").forEach(tab => tab.addEventListener("click", () => setView(tab.dataset.view)));
  document.querySelectorAll("[data-back-portfolio]").forEach(button => button.addEventListener("click", () => setView("portfolio")));

  const printButton = document.getElementById("print-resume");
  if (printButton) printButton.addEventListener("click", () => window.print());
  const copyButton = document.getElementById("copy-email");
  if (copyButton) copyButton.addEventListener("click", async () => {
    const email = "ajoshi.coep@gmail.com";
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        showToast("Email address copied.");
      } else {
        showToast(email);
      }
    } catch {
      showToast(email);
    }
  });

  function projectCard(project, index) {
    const stack = Array.isArray(project.stack) ? project.stack.slice(0, 5) : [];
    const links = [
      ["Live demo ↗", safeHttpsUrl(project.demoUrl)],
      ["Source ↗", safeHttpsUrl(project.repoUrl)],
      ["Architecture ↗", safeHttpsUrl(project.architectureUrl)]
    ].filter(pair => pair[1]);
    return `<article class="independent-project-card">
      <div class="project-art" aria-hidden="true">BUILD / 0${index + 1}</div>
      <div class="project-copy">
        <span class="project-category">${escapeHtml(project.category || "INDEPENDENT PROJECT")}</span>
        <h3>${escapeHtml(project.title || "Untitled project")}</h3>
        <p>${escapeHtml(project.summary || "Project details to be added.")}</p>
        ${stack.length ? `<p class="project-stack">${stack.map(escapeHtml).join(" · ")}</p>` : ""}
        <div class="project-links">${links.map(([label, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${label}</a>`).join("")}</div>
      </div>
    </article>`;
  }

  function renderIndependentProjects() {
    const grid = document.getElementById("independent-project-grid");
    if (!grid) return;
    const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS.slice(0, 2) : [];
    if (projects.length) {
      grid.innerHTML = projects.map(projectCard).join("");
      return;
    }
    grid.innerHTML = `
      <article class="independent-project-card">
        <div class="project-art" aria-hidden="true">AI / 01</div>
        <div class="project-copy"><span class="project-category">INDEPENDENT AI APPLICATION</span><h3>First independent build</h3><p>A focused application with its own live demo, source repository and architecture notes.</p><span class="project-category">SPACE RESERVED · NOT YET PUBLISHED</span></div>
      </article>
      <article class="independent-project-card">
        <div class="project-art" aria-hidden="true">AI / 02</div>
        <div class="project-copy"><span class="project-category">AI / DEVELOPER TOOLING</span><h3>Second independent build</h3><p>Room for another practical application, integration or developer tool that demonstrates engineering depth beyond the CV.</p><span class="project-category">SPACE RESERVED · NOT YET PUBLISHED</span></div>
      </article>`;
  }
  renderIndependentProjects();

  const year = new Date().getFullYear();
  document.querySelectorAll("#current-year, .year-copy").forEach(el => { el.textContent = String(year); });
  applyFilter("all");
})();

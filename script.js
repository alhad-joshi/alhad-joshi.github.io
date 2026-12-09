(() => {
  "use strict";

  // Career and project details below are based on the supplied CV.
  // Architecture diagrams are deliberately high-level illustrations, not employer source designs.
  const experiences = {
    ubs: {
      id: "ubs", index: "01", mark: "U", title: "UBS",
      subtitle: "Senior Enterprise & AI Architecture Lead / Senior Java Developer · Apr 2025–Present · Switzerland",
      role: "Senior Enterprise & AI Architecture Lead / Senior Java Developer",
      period: "Apr 2025 – Present", location: "Switzerland",
      overviewTitle: "Modernising platforms and making AI useful in engineering workflows.",
      overview: "At UBS, my work combines enterprise and AI-oriented architecture with hands-on Java development. I developed a custom Model Context Protocol (MCP) server integrated with Sonatype Nexus IQ to automate dependency resolution and CVE patching. I have also steered the migration of a wealth management loan platform to Spring Boot microservices and supported observability onboarding with OpenTelemetry and the LGTM stack.",
      focus: ["Custom MCP server development", "Sonatype Nexus IQ integration", "Spring Boot microservices", "OpenTelemetry and LGTM observability"],
      projects: [
        { title: "AI-assisted dependency management", type: "mcp", summary: "Custom MCP server integrated with Sonatype Nexus IQ to automate dependency resolution and CVE patching.", role: "Architected and developed the custom MCP server and its integration with Nexus IQ.", result: "Reduced manual vulnerability-management effort by 90%.", nodes: [
          ["Engineer / AI client", "Requests a dependency"], ["Custom MCP server", "Tools and integration boundary"], ["Sonatype Nexus IQ", "Dependency intelligence"], ["Resolution workflow", "CVE findings and patching"]
        ]},
        { title: "Platform modernisation & observability", type: "otel", summary: "Migration of a wealth management loan platform to Spring Boot microservices, with OpenTelemetry and LGTM onboarding.", role: "Steered the platform migration and automated onboarding for the open-source LGTM observability stack.", result: "Established a common observability path across logs, metrics and traces; the CV describes a significant OPEX reduction.", nodes: [
          ["Loan platform", "Wealth management"], ["Spring Boot services", "Microservice architecture"], ["OpenTelemetry", "Instrumentation and signals"], ["LGTM stack", "Loki · Grafana · Tempo · Mimir"]
        ]}
      ],
      impact: [
        ["90% less manual effort", "Integrated a custom MCP server with Sonatype Nexus IQ to automate dependency resolution and CVE patching."],
        ["Platform migration", "Steered migration of a wealth management loan platform to Spring Boot microservices."],
        ["Observability", "Automated onboarding for the open-source LGTM stack using OpenTelemetry."],
        ["Architecture + delivery", "Combined hands-on Java development with platform-level engineering and integration work."]
      ],
      contribution: "I work across the boundary between architecture and implementation: understanding the operational problem, defining a useful integration boundary, building the capability and making sure it can be operated and maintained."
    },
    creditsuisse: {
      id: "creditsuisse", index: "02", mark: "CS", title: "Credit Suisse",
      subtitle: "Tech Lead & Engineering Manager · Jul 2018–Apr 2025 · Lausanne, Switzerland & India",
      role: "Tech Lead & Engineering Manager", period: "Jul 2018 – Apr 2025", location: "Lausanne, Switzerland & India",
      overviewTitle: "Leading teams while strengthening the engineering foundations of banking platforms.",
      overview: "At Credit Suisse, I managed two cross-functional engineering teams across distributed locations. My responsibilities included hiring, one-to-one performance coaching, sprint planning and career development. Alongside the people leadership work, I drove technical governance and platform engineering across non-financial risk workflows, client-data audit capabilities and core-banking integrations.",
      focus: ["Leadership of two cross-functional teams", "Hiring, coaching and career development", "Flowable BPM and automated testing", "Audit trail and client-data compliance", "Kafka and REST integration with Temenos T24"],
      projects: [
        { title: "Flowable BPM quality transformation", type: "flowable", summary: "Technical governance and automated testing for a Flowable BPM Non-Financial Risk platform.", role: "Spearheaded technical governance and established an automated testing discipline.", result: "Raised test coverage from 0% to 66% and eliminated release defects.", nodes: [
          ["Risk workflows", "Non-Financial Risk"], ["Flowable BPM", "Workflow orchestration"], ["Automated tests", "Process and service coverage"], ["Release confidence", "Defect prevention"]
        ]},
        { title: "Centralised audit trail", type: "audit", summary: "A central audit-trail service to abstract Client Identifying Data (CID) compliance concerns across services.", role: "Architected the centralised audit-trail service and its abstraction for client-data compliance.", result: "Created a shared audit capability rather than duplicating audit concerns across consuming services.", nodes: [
          ["Banking services", "Business operations"], ["Audit trail service", "Central abstraction"], ["Audit records", "Traceable activity"], ["Compliance use", "Review and oversight"]
        ]},
        { title: "Temenos T24 integration", type: "temenos", summary: "Microservices integration with the Temenos T24 core-banking platform using Kafka and REST APIs.", role: "Led the microservices integration work and the use of event-driven and API-based communication.", result: "Connected service capabilities with the core-banking platform through Kafka and REST integration patterns.", nodes: [
          ["Domain services", "Banking capabilities"], ["Integration services", "Microservice boundary"], ["Kafka + REST APIs", "Events and requests"], ["Temenos T24", "Core banking"]
        ]}
      ],
      impact: [
        ["2 engineering teams", "Managed two cross-functional teams across distributed locations."],
        ["0% → 66% coverage", "Introduced automated testing discipline for a Flowable BPM Non-Financial Risk platform."],
        ["Release quality", "The CV records that the testing transformation eliminated release defects."],
        ["Banking integration", "Led microservices integration with Temenos T24 through Kafka and REST APIs."]
      ],
      contribution: "I balanced people leadership with technical governance: helping engineers grow, creating clarity around delivery and improving the engineering practices that make complex banking platforms safer to change."
    },
    citi: {
      id: "citi", index: "03", mark: "C", title: "Citibank",
      subtitle: "Senior Software Engineer & Technical Lead · Dec 2013–Jul 2018 · Pune, India",
      role: "Senior Software Engineer & Technical Lead", period: "Dec 2013 – Jul 2018", location: "Pune, India",
      overviewTitle: "Building low-latency infrastructure for options routing.",
      overview: "At Citibank, I led a local engineering team building options-routing infrastructure. The work involved low-latency messaging through 29West/LBM and lock-free Java concurrency, with a sub-millisecond p99 service-level target.",
      focus: ["Options-routing infrastructure", "29West / LBM messaging", "Lock-free Java concurrency", "Low-latency performance engineering", "Technical leadership"],
      projects: [
        { title: "Low-latency options routing", type: "trading", summary: "An options-routing engine using 29West/LBM messaging and lock-free Java concurrency.", role: "Led the local engineering team building the routing infrastructure.", result: "Designed to operate under sub-millisecond p99 latency service-level targets.", nodes: [
          ["Options flow", "Incoming routing events"], ["29West / LBM", "Low-latency messaging"], ["Java routing engine", "Lock-free concurrency"], ["Route consumers", "Downstream handling"]
        ]}
      ],
      impact: [
        ["Sub-millisecond p99", "Worked to a sub-millisecond p99 service-level target for the low-latency routing infrastructure."],
        ["Low-latency messaging", "Used 29West/LBM messaging in the routing platform."],
        ["Java concurrency", "Applied lock-free Java concurrency techniques."],
        ["Team leadership", "Led the local engineering team building the infrastructure."]
      ],
      contribution: "This experience strengthened my foundations in performance-sensitive Java systems: understanding concurrency, reducing coordination overhead and treating latency as an architectural concern."
    },
    amazon: {
      id: "amazon", index: "04", mark: "a", title: "Amazon",
      subtitle: "Software Engineer · Jun 2011–Dec 2013 · Pune, India",
      role: "Software Engineer", period: "Jun 2011 – Dec 2013", location: "Pune, India",
      overviewTitle: "Building ingestion pipelines and services for global retail operations.",
      overview: "At Amazon, I engineered automated catalog-ingestion pipelines and scalable web services. The work supported retail category expansion and merchant onboarding across global Amazon marketplaces.",
      focus: ["Retail catalog ingestion", "Automated data pipelines", "Scalable web services", "Merchant onboarding", "Global marketplace operations"],
      projects: [
        { title: "Retail catalog ingestion & onboarding", type: "catalog", summary: "Automated catalog-ingestion pipelines and web services supporting merchant onboarding and category expansion.", role: "Engineered ingestion pipelines and scalable web services used in catalog and onboarding flows.", result: "Supported rapid retail category expansion and merchant onboarding across global marketplaces.", nodes: [
          ["Merchant / product data", "Marketplace inputs"], ["Ingestion pipelines", "Automated intake"], ["Catalog services", "Processing and records"], ["Global marketplaces", "Category expansion"]
        ]}
      ],
      impact: [
        ["Catalog ingestion", "Engineered automated catalog-ingestion pipelines."],
        ["Merchant onboarding", "Built scalable web services supporting merchant onboarding."],
        ["Global scope", "Work supported global Amazon marketplaces."],
        ["Retail expansion", "Pipelines powered rapid retail category expansion."]
      ],
      contribution: "The experience reinforced the importance of dependable data movement: automate ingestion, make the service boundary clear and ensure the resulting data can support downstream retail workflows."
    },
    oracle: {
      id: "oracle", index: "05", mark: "O", title: "Oracle",
      subtitle: "Software Engineer · 2010–2011 · India",
      role: "Software Engineer", period: "2010 – 2011", location: "India",
      overviewTitle: "Enterprise CRM development with Siebel.",
      overview: "At Oracle, I developed Siebel CRM ADM modules as part of enterprise application development. This role added to my experience working in established software products and extending capabilities within a large enterprise environment.",
      focus: ["Siebel CRM", "ADM modules", "Enterprise application development", "Working within established software platforms"],
      projects: [
        { title: "Siebel CRM ADM modules", type: "crm", summary: "Development of Siebel CRM ADM modules for enterprise application environments.", role: "Developed Siebel CRM ADM modules.", result: "Contributed to enterprise CRM functionality within an established software platform.", nodes: [
          ["CRM platform", "Siebel environment"], ["ADM modules", "Application modules"], ["Enterprise workflows", "CRM operations"], ["Business users", "Customer-facing teams"]
        ]}
      ],
      impact: [
        ["Enterprise CRM", "Developed Siebel CRM ADM modules."],
        ["Product engineering", "Worked within an established enterprise software platform."],
        ["Application development", "Contributed to CRM module development."],
        ["Career foundation", "Built experience in enterprise application engineering."]
      ],
      contribution: "This experience strengthened my understanding of enterprise application development and the care required when extending established platforms."
    },
    hp: {
      id: "hp", index: "06", mark: "H", title: "Hewlett-Packard",
      subtitle: "Software Engineer · 2008–2010 · India",
      role: "Software Engineer", period: "2008 – 2010", location: "India",
      overviewTitle: "Database diagnostics and Java modernisation.",
      overview: "At Hewlett-Packard, I worked on Database Smart Plugins and the migration of legacy diagnostic engines to Java. This was an early foundation in systems-level engineering and working with existing diagnostic capabilities.",
      focus: ["Database Smart Plugins", "Systems diagnostics", "Java migration", "Legacy engine modernisation"],
      projects: [
        { title: "Database Smart Plugins", type: "diagnostics", summary: "Database Smart Plugins and Java migration of legacy diagnostic engines.", role: "Worked on Database Smart Plugins and migrated legacy diagnostic engines to Java.", result: "Helped move diagnostic capabilities from legacy implementations into Java.", nodes: [
          ["Database systems", "Monitored environment"], ["Diagnostic plugins", "Signal collection"], ["Java migration", "Modernised engine"], ["Diagnostics output", "Operational insights"]
        ]}
      ],
      impact: [
        ["Database diagnostics", "Worked on Database Smart Plugins."],
        ["Java migration", "Migrated legacy diagnostic engines to Java."],
        ["Systems engineering", "Built early experience in database and platform diagnostics."],
        ["Career foundation", "Developed a grounding in enterprise systems and maintainable software."]
      ],
      contribution: "This role gave me an early appreciation for systems diagnostics, understanding legacy behaviour and modernising software without losing the capabilities users depend on."
    }
  };

  const dialog = document.getElementById("experienceDialog");
  const content = document.getElementById("dialogContent");
  const title = document.getElementById("dialogTitle");
  const subtitle = document.getElementById("dialogSubtitle");
  const kicker = document.getElementById("dialogKicker");
  const mark = document.getElementById("dialogMark");
  const tabs = [...document.querySelectorAll(".dialog-tab")];
  let activeExperience = "ubs";
  let activeTab = "overview";
  let activeProject = 0;
  let lastTrigger = null;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]));

  function renderArchitecture(project) {
    const nodes = project.nodes;
    const count = nodes.length;
    const width = count === 5 ? 132 : 154;
    const gap = count === 5 ? 24 : 34;
    const left = count === 5 ? 14 : 28;
    const total = left * 2 + width * count + gap * (count - 1);
    const boxY = 72;
    const boxH = 118;
    const boxW = width;
    const centerY = boxY + boxH / 2;
    const rects = nodes.map((node, i) => {
      const x = left + i * (boxW + gap);
      const cls = i === 1 ? "core" : (i === 0 ? "alt" : "");
      const titleY = boxY + 42;
      const lineText = node[1].split(" · ");
      const lines = lineText.length > 1
        ? lineText.map((line, index) => `<text class="arch-small" x="${x + boxW/2}" y="${boxY + 72 + index * 15}">${escapeHtml(line)}</text>`).join("")
        : `<text class="arch-small" x="${x + boxW/2}" y="${boxY + 78}">${escapeHtml(node[1])}</text>`;
      const title = node[0].length > 22 ? node[0].replace(/\s+/g, " ") : node[0];
      return `<g><rect class="arch-box ${cls}" x="${x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="9"/><text class="arch-text" x="${x + boxW/2}" y="${titleY}">${escapeHtml(title)}</text>${lines}</g>`;
    }).join("");
    const arrows = nodes.slice(0, -1).map((_, i) => {
      const x1 = left + i * (boxW + gap) + boxW;
      const x2 = x1 + gap - 5;
      return `<path class="arch-line" d="M${x1 + 2} ${centerY}H${x2}" marker-end="url(#archArrow)"/>`;
    }).join("");
    return `<svg class="arch-svg" viewBox="0 0 ${total} 265" role="img" aria-label="Illustrative system flow for ${escapeHtml(project.title)}"><defs><marker id="archArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#68a99f"/></marker></defs><text class="arch-small" x="${total/2}" y="32">CONCEPTUAL FLOW · HIGH-LEVEL RESPONSIBILITIES</text>${arrows}${rects}<path class="arch-dash" d="M${left + boxW/2} 216H${total-left-boxW/2}"/><text class="arch-small" x="${total/2}" y="239">BOUNDARIES · INTEGRATION · OPERATIONAL OUTCOME</text></svg>`;
  }

  function renderProject(project, index) {
    return `<div class="project-summary"><div><span class="detail-label">SELECTED CASE STUDY</span><h3>${escapeHtml(project.title)}</h3><p>${escapeHtml(project.summary)}</p></div><div class="project-facts"><span class="detail-label">MY CONTRIBUTION</span><p>${escapeHtml(project.role)}</p><span class="detail-label">OUTCOME</span><p>${escapeHtml(project.result)}</p></div></div><div class="arch-wrap"><div class="arch-title"><span>SIMPLIFIED SYSTEM VIEW</span><span>ILLUSTRATIVE · NOT EMPLOYER SOURCE ARCHITECTURE</span></div>${renderArchitecture(project)}<p class="arch-note">This diagram is a high-level explanation based on the project summary in the supplied CV. It is not a depiction of an employer's actual internal architecture, network, data or implementation.</p></div>`;
  }

  function renderOverview(item) {
    return `<div class="overview-layout"><div class="detail-copy"><span class="detail-label">THE ROLE · ${escapeHtml(item.period)}</span><h3>${escapeHtml(item.role)}</h3><p class="detail-location">${escapeHtml(item.location)}</p><span class="detail-label">THE WORK</span><p>${escapeHtml(item.overview)}</p><span class="detail-label">HOW I APPROACH IT</span><p>${escapeHtml(item.contribution)}</p></div><aside class="detail-aside"><h4>AREAS OF FOCUS</h4><ul>${item.focus.map(x => `<li>${escapeHtml(x)}</li>`).join("")}</ul><div class="aside-project-count"><strong>${item.projects.length}</strong><span>case ${item.projects.length === 1 ? "study" : "studies"} to explore</span></div></aside></div>`;
  }

  function renderArchitectureTab(item) {
    const project = item.projects[activeProject] || item.projects[0];
    const selector = item.projects.length > 1
      ? `<div class="project-selector" role="group" aria-label="Select a project">${item.projects.map((p, i) => `<button class="project-chip ${i === activeProject ? "is-active" : ""}" type="button" data-project-index="${i}" aria-pressed="${i === activeProject}">${escapeHtml(p.title)}</button>`).join("")}</div>`
      : "";
    return `${selector}${renderProject(project, activeProject)}`;
  }

  function renderImpact(item) {
    return `<div class="impact-detail-grid">${item.impact.map(([heading, body]) => `<article class="impact-detail"><span>${escapeHtml(heading.toUpperCase())}</span><p>${escapeHtml(body)}</p></article>`).join("")}</div>`;
  }

  function renderTab() {
    const item = experiences[activeExperience];
    tabs.forEach(tab => {
      const selected = tab.dataset.tab === activeTab;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-selected", String(selected));
    });
    if (activeTab === "overview") content.innerHTML = renderOverview(item);
    if (activeTab === "architecture") content.innerHTML = renderArchitectureTab(item);
    if (activeTab === "impact") content.innerHTML = renderImpact(item);
  }

  function openExperience(id, trigger) {
    const item = experiences[id];
    if (!item) return;
    activeExperience = id;
    activeTab = "overview";
    activeProject = 0;
    lastTrigger = trigger || document.activeElement;
    title.textContent = item.title;
    subtitle.textContent = item.subtitle;
    kicker.textContent = `CAREER / ${item.index}`;
    mark.textContent = item.mark;
    renderTab();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "open");
  }

  document.querySelectorAll("[data-experience]").forEach(button => button.addEventListener("click", () => openExperience(button.dataset.experience, button)));
  document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", event => {
    event.stopPropagation();
    openExperience(button.dataset.open, button);
  }));
  tabs.forEach(tab => tab.addEventListener("click", () => { activeTab = tab.dataset.tab; renderTab(); }));
  content.addEventListener("click", event => {
    const projectButton = event.target.closest("[data-project-index]");
    if (!projectButton) return;
    activeProject = Number(projectButton.dataset.projectIndex);
    renderTab();
  });
  document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus(); });
  document.getElementById("dialogNext").addEventListener("click", () => {
    const ids = Object.keys(experiences);
    const next = ids[(ids.indexOf(activeExperience) + 1) % ids.length];
    openExperience(next, lastTrigger);
  });

  const filters = [...document.querySelectorAll("[data-filter]")];
  const capabilityCards = [...document.querySelectorAll(".capability-card")];
  const emptyMessage = document.getElementById("filterEmpty");
  filters.forEach(filter => filter.addEventListener("click", () => {
    filters.forEach(item => item.classList.toggle("is-active", item === filter));
    let visible = 0;
    capabilityCards.forEach(card => {
      const show = filter.dataset.filter === "all" || card.dataset.category === filter.dataset.filter;
      card.hidden = !show;
      if (show) visible++;
    });
    emptyMessage.hidden = visible !== 0;
  }));

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  const config = window.PORTFOLIO_CONFIG || {};
  const setupNote = document.getElementById("contactSetup");
  let visibleContact = false;
  if (config.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.email)) {
    document.querySelectorAll(".email-link").forEach(link => { link.href = `mailto:${config.email}`; link.hidden = false; });
    visibleContact = true;
  }
  if (config.linkedinUrl && /^https:\/\//i.test(config.linkedinUrl)) {
    document.querySelectorAll(".linkedin-link").forEach(link => { link.href = config.linkedinUrl; link.hidden = false; });
    visibleContact = true;
  }
  if (config.resumePath && /^assets\/[\w./-]+\.pdf$/i.test(config.resumePath)) {
    document.querySelectorAll(".resume-link").forEach(link => { link.href = config.resumePath; link.hidden = false; });
  }
  if (config.githubUrl && /^https:\/\//i.test(config.githubUrl)) {
    document.querySelectorAll(".github-link").forEach(link => { link.href = config.githubUrl; link.hidden = false; });
    visibleContact = true;
  }
  if (visibleContact) setupNote.hidden = true;

  // Independent projects are maintained separately in projects.js.
  const projectGrid = document.getElementById("independentProjectGrid");
  const independentProjects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const safeExternalUrl = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" ? url.href : "";
    } catch (_) { return ""; }
  };
  if (projectGrid && independentProjects.length) {
    projectGrid.innerHTML = independentProjects.map((project, index) => {
      const titleText = escapeHtml(project.title || `Independent project ${index + 1}`);
      const categoryText = escapeHtml(project.category || "INDEPENDENT PROJECT");
      const statusText = escapeHtml(project.status || "IN DEVELOPMENT");
      const summaryText = escapeHtml(project.summary || "Project description to be added.");
      const stack = Array.isArray(project.stack) ? project.stack.slice(0, 7) : [];
      const repoUrl = safeExternalUrl(project.repoUrl);
      const demoUrl = safeExternalUrl(project.demoUrl);
      const architectureUrl = safeExternalUrl(project.architectureUrl);
      const links = [
        demoUrl ? `<a href="${demoUrl}" target="_blank" rel="noopener noreferrer">Live demo <span aria-hidden="true">↗</span></a>` : "",
        repoUrl ? `<a href="${repoUrl}" target="_blank" rel="noopener noreferrer">Source code <span aria-hidden="true">↗</span></a>` : "",
        architectureUrl ? `<a href="${architectureUrl}" target="_blank" rel="noopener noreferrer">Architecture <span aria-hidden="true">↗</span></a>` : ""
      ].filter(Boolean).join("");
      return `<article class="independent-project-card"><div class="independent-project-top"><span class="project-index">PROJECT / ${String(index + 1).padStart(2, "0")}</span><span class="project-status">${statusText}</span></div><div class="project-art project-art-live"><span class="project-art-core">${escapeHtml(String(project.mark || "AI").slice(0, 4))}</span><span class="project-art-orbit orbit-one"></span><span class="project-art-orbit orbit-two"></span></div><div class="project-card-copy"><span class="project-category">${categoryText}</span><h3>${titleText}</h3><p>${summaryText}</p>${stack.length ? `<div class="project-stack">${stack.map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>` : ""}<div class="project-card-footer">${links || `<span>Links will be added when public</span>`}<span class="project-arrow" aria-hidden="true">↗</span></div></div></article>`;
    }).join("");
    const projectNote = document.querySelector(".project-lab-note");
    if (projectNote) projectNote.textContent = "Project cards are maintained in projects.js. Each application can be developed, deployed and versioned in its own repository.";
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();

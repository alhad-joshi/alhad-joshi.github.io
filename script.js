(() => {
  "use strict";

  // Career and project details below are based on the supplied CV.
  // Architecture diagrams are deliberately high-level illustrations, not employer source designs.
  const experiences = {
    ubs: {
      id: "ubs", index: "01", mark: "U", title: "UBS",
      subtitle: "AI engineering · Java backend · platform observability · Apr 2025–Present · Switzerland",
      role: "Senior Enterprise & AI Architecture Lead / Senior Java Developer",
      period: "Apr 2025 – Present", location: "Switzerland",
      overviewTitle: "Applying AI to engineering workflows while modernising backend platforms.",
      overview: "At UBS, AI-assisted engineering is a prominent part of my work, alongside hands-on Java backend development and platform modernisation. I designed and developed a custom Model Context Protocol (MCP) server integrated with Sonatype Nexus IQ to automate dependency resolution and CVE patching. I also work on the modernisation of wealth management loan and mortgage services into Spring Boot microservices on Azure, and on making OpenTelemetry and the open-source LGTM stack easier to adopt through automation.",
      focus: ["Custom MCP server and Nexus IQ integration", "AI-assisted dependency resolution and CVE remediation", "Java backend development with Spring Boot microservices", "Wealth management loan and mortgage modernisation on Azure", "OpenTelemetry and LGTM adoption using Ansible", "Developer-layer production support and root-cause analysis"],
      projects: [
        { title: "AI-assisted dependency and vulnerability remediation", type: "mcp", summary: "A custom MCP server integrated with Sonatype Nexus IQ to support dependency resolution and CVE patching workflows.", role: "Designed and developed the custom MCP server and its integration with Nexus IQ, exposing useful engineering capabilities through an MCP interface.", result: "Reduced manual vulnerability-remediation effort by 90%.", metric: "90% less manual remediation effort", nodes: [
          ["AI agent / client", "Engineering request", "An AI-enabled engineering workflow initiates a request for dependency or vulnerability-related work."],
          ["Custom MCP server", "Tools and integration", "The MCP server exposes the required engineering capabilities and coordinates the integration boundary."],
          ["Sonatype Nexus IQ", "Dependency intelligence", "Nexus IQ provides dependency and vulnerability information used by the workflow."],
          ["Remediation workflow", "Resolution and patching", "The workflow supports dependency resolution and CVE patching activities."]
        ]},
        { title: "Java backend & loan-platform modernisation", type: "backend", summary: "Modernisation of wealth management loan and mortgage services to in-house Spring Boot microservices on Azure.", role: "Contributed hands-on Java backend engineering and technical work around the microservices transition, alongside developer-layer L3 production support and root-cause analysis.", result: "Helped move loan and mortgage capabilities towards an in-house Spring Boot microservices architecture on Azure.", nodes: [
          ["Loan & mortgage services", "Wealth management", "The wealth management loan and mortgage capabilities being modernised."],
          ["Spring Boot services", "Java microservices", "In-house Java services form the modernised application layer."],
          ["Azure platform", "Runtime environment", "The modernised services run on the Azure platform."],
          ["L3 support & RCA", "Production engineering", "Developer-layer production support and root-cause analysis help diagnose and resolve complex issues."]
        ]},
        { title: "OpenTelemetry & LGTM adoption", type: "observability", summary: "Automated onboarding of Java applications to the open-source LGTM observability stack using OpenTelemetry standards and customised Ansible playbooks.", role: "Developed customised Ansible automation and contributed to repeatable OpenTelemetry onboarding across the observability stack.", result: "Helped establish a repeatable path for application logs, metrics and traces across Loki, Grafana, Tempo and Mimir, supporting the OPEX reduction described in the CV.", nodes: [
          ["Java applications", "Services to observe", "Application services emit telemetry signals that need consistent instrumentation and onboarding."],
          ["OpenTelemetry", "Instrumentation / OTLP", "OpenTelemetry provides a consistent approach to generating and exporting traces, metrics and logs."],
          ["Collector layer", "Alloy / OTel Collector", "The collector layer receives and routes telemetry to the appropriate backends. The diagram is a simplified conceptual flow."],
          ["LGTM stack", "Logs · metrics · traces", "The open-source stack provides log, metric and trace storage and visualisation capabilities, supporting the OPEX-reduction goal described in the CV."]
        ]}
      ],
      impact: [
        ["AI-enabled engineering", "Built a custom MCP server integrated with Sonatype Nexus IQ for dependency resolution and CVE patching; manual remediation effort was reduced by 90%."],
        ["Java backend delivery", "Contributed to wealth management loan and mortgage modernisation using in-house Spring Boot microservices on Azure."],
        ["Platform observability", "Automated OpenTelemetry onboarding for the LGTM stack using customised Ansible playbooks."],
        ["Production engineering", "Combined development work with developer-layer L3 support and root-cause analysis."]
      ],
      contribution: "I enjoy working across the full engineering problem: understanding where effort or risk sits, designing a practical integration, implementing the Java or automation needed, and making the result observable and supportable. AI is one part of that approach, alongside backend engineering and platform reliability."
    },
    creditsuisse: {
      id: "creditsuisse", index: "02", mark: "CS", title: "Credit Suisse",
      subtitle: "Tech Lead & Engineering Manager · Jul 2018–Apr 2025 · Lausanne, Switzerland & India",
      role: "Tech Lead & Engineering Manager", period: "Jul 2018 – Apr 2025", location: "Lausanne, Switzerland & India",
      overviewTitle: "Enterprise integration and shared platform engineering across banking, Compliance and Risk.",
      overview: "At Credit Suisse, I combined hands-on platform engineering with technical and people leadership. I developed a Front-to-Back (F2B) component to synchronise data between Front, Credit Suisse's custom system, and Back, Temenos T24, using Temenos' Java interface. I also developed common libraries and reusable microservices for the wider Compliance & Risk division, including business-audit-trail-service, so consuming systems could submit business audit trails with CID and rely on shared CID and archival capabilities. Alongside this work, I managed two cross-functional engineering teams and drove an automated-testing transformation for a Flowable BPM Non-Financial Risk platform.",
      focus: ["Front-to-Back data synchronisation between CS Front and Temenos T24", "Java integration through Temenos' interface", "Common libraries and reusable Compliance & Risk microservices", "Business audit trail service with shared CID and archival handling", "Leadership of two cross-functional teams", "Flowable BPM testing and engineering quality"],
      projects: [
        { title: "Front-to-Back (F2B) integration with Temenos T24", type: "f2b", summary: "A component developed to synchronise data between Front, Credit Suisse's custom system, and Back, Temenos T24.", role: "Developed the F2B component and integrated with Temenos through its Java interface. The work was building the integration component, not changing Temenos internals.", result: "Connected the custom Front system with the Temenos T24 core-banking platform through a Java-based integration boundary.", nodes: [
          ["Front system", "Credit Suisse custom system", "The custom Front system is the source side of the synchronisation flow."],
          ["F2B component", "Data synchronisation", "The component developed to synchronise data between the Front and Back systems."],
          ["Temenos Java interface", "Java integration API", "The Java interface provided by Temenos is used to interact with the core-banking platform."],
          ["Temenos T24", "Back / core banking", "The Temenos T24 platform is the Back system in this integration context."]
        ]},
        { title: "Shared Compliance & Risk platform services", type: "shared-platform", summary: "Common libraries and reusable microservices for the wider Compliance & Risk division, including business-audit-trail-service.", role: "Developed shared libraries and microservices so consuming systems could submit business audit trails with CID to a central service and rely on common CID and archival capabilities.", result: "Gave Compliance & Risk applications a shared audit-trail capability, reducing the need for each consuming system to implement CID and archival concerns independently.", nodes: [
          ["Compliance & Risk apps", "Consuming systems", "Applications across the division generate business events and need to submit auditable activity."],
          ["Common libraries", "Shared integration layer", "Reusable libraries provide a consistent way for applications to integrate with the shared service."],
          ["Business audit trail", "Central microservice", "The service receives business audit trail data, including CID, from consuming systems."],
          ["CID + archival services", "Shared capabilities", "Common CID handling and archival capabilities are used so individual applications do not need to own those concerns separately."]
        ]},
        { title: "Flowable BPM quality transformation", type: "flowable", summary: "Technical governance and automated testing for a Flowable BPM Non-Financial Risk platform.", role: "Established an automated testing discipline and strengthened technical governance for the platform.", result: "Within eight months, class coverage increased from 0% to 66% and line coverage reached 44%; the CV also records the elimination of release defects.", metric: "0% → 66% class · 44% line · 8 months", nodes: [
          ["NFR workflows", "Risk and incident lifecycle", "The platform orchestrates Non-Financial Risk workflows and related case lifecycles."],
          ["Flowable BPM", "Workflow platform", "Flowable BPM provides the process orchestration layer."],
          ["Automated testing", "Coverage and quality", "Automated tests and quality governance were introduced to strengthen confidence in changes."],
          ["Release governance", "Defect prevention", "The testing discipline improved release confidence and the CV records release defects eliminated."]
        ]}
      ],
      impact: [
        ["Front-to-Back integration", "Developed an F2B component synchronising Credit Suisse's custom Front system with Temenos T24 through Temenos' Java interface."],
        ["Shared platform services", "Developed common libraries and reusable microservices for Compliance & Risk, including business-audit-trail-service with shared CID and archival handling."],
        ["Engineering leadership", "Managed two cross-functional engineering teams, including hiring, one-to-ones, sprint execution and career development."],
        ["Testing transformation", "On the Flowable BPM Non-Financial Risk platform, raised class coverage from 0% to 66% and line coverage to 44% within eight months."]
      ],
      contribution: "I worked at both the application and enterprise-platform level: connecting core banking systems, creating reusable services for a wider division, and helping engineers deliver through coaching, technical governance and better testing practices."
    },
    citi: {
      id: "citi", index: "03", mark: "C", title: "Citibank",
      subtitle: "Senior Software Engineer & Technical Lead · Dec 2013–Jul 2018 · Pune, India",
      role: "Senior Software Engineer & Technical Lead", period: "Dec 2013 – Jul 2018", location: "Pune, India",
      overviewTitle: "Building low-latency infrastructure for options routing.",
      overview: "At Citibank, I led a local engineering team building options-routing infrastructure. The work involved low-latency messaging through 29West/LBM and lock-free Java concurrency, with a sub-millisecond p99 service-level target.",
      focus: ["Options-routing infrastructure", "29West / LBM messaging", "Lock-free Java concurrency", "Low-latency performance engineering", "Technical leadership"],
      projects: [
        { title: "Low-latency options routing", type: "trading", summary: "An options-routing engine using 29West/LBM messaging and lock-free Java concurrency.", role: "Led the local engineering team building the routing infrastructure.", result: "Worked to a sub-millisecond p99 latency service-level target for the options-routing infrastructure.", metric: "p99 target < 1 ms", nodes: [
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
  let activeNode = 0;
  let lastTrigger = null;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[char]));

  function renderArchitecture(project) {
    const nodes = project.nodes || [];
    const count = nodes.length;
    const boxW = count >= 5 ? 124 : 146;
    const gap = count >= 5 ? 18 : 26;
    const left = 22;
    const total = left * 2 + boxW * count + gap * Math.max(0, count - 1);
    const boxY = 68;
    const boxH = 116;
    const centerY = boxY + boxH / 2;
    const wrapTitle = value => {
      const words = String(value).split(/\s+/);
      const lines = [];
      let line = "";
      words.forEach(word => {
        const next = line ? `${line} ${word}` : word;
        if (next.length > 19 && line) { lines.push(line); line = word; }
        else line = next;
      });
      if (line) lines.push(line);
      return lines.slice(0, 2);
    };
    const rects = nodes.map((node, i) => {
      const x = left + i * (boxW + gap);
      const titleLines = wrapTitle(node[0]);
      const titleMarkup = titleLines.map((line, index) => `<text class="arch-text" x="${x + boxW / 2}" y="${boxY + 38 + index * 14}">${escapeHtml(line)}</text>`).join("");
      const subtitle = String(node[1] || "").split(" · ").slice(0, 2);
      const subtitleMarkup = subtitle.map((line, index) => `<text class="arch-small" x="${x + boxW / 2}" y="${boxY + 77 + index * 13}">${escapeHtml(line)}</text>`).join("");
      const cls = i === activeNode ? "is-selected" : (i === 0 ? "is-source" : "");
      return `<g class="arch-node ${cls}" data-node-index="${i}" role="button" tabindex="0" aria-label="Inspect ${escapeHtml(node[0])}" aria-pressed="${i === activeNode}"><rect class="arch-box" x="${x}" y="${boxY}" width="${boxW}" height="${boxH}" rx="9"/><text class="arch-index" x="${x + 13}" y="${boxY + 18}">0${i + 1}</text>${titleMarkup}${subtitleMarkup}</g>`;
    }).join("");
    const arrows = nodes.slice(0, -1).map((_, i) => {
      const x1 = left + i * (boxW + gap) + boxW;
      const x2 = x1 + gap - 5;
      return `<path class="arch-line" d="M${x1 + 2} ${centerY}H${x2}" marker-end="url(#archArrow)"/>`;
    }).join("");
    const selected = nodes[activeNode] || nodes[0] || ["Component", "", "Select a component to inspect its role."];
    const selector = nodes.map((node, index) => `<button class="node-chip ${index === activeNode ? "is-selected" : ""}" type="button" data-node-index="${index}" aria-pressed="${index === activeNode}">${String(index + 1).padStart(2, "0")} · ${escapeHtml(node[0])}</button>`).join("");
    return `<div class="architecture-explorer"><svg class="arch-svg" viewBox="0 0 ${total} 222" role="group" aria-label="Interactive architecture diagram for ${escapeHtml(project.title)}"><defs><marker id="archArrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6" fill="none" stroke="#68a99f"/></marker></defs><text class="arch-small" x="${total / 2}" y="28">SIMPLIFIED SYSTEM FLOW · SELECT A COMPONENT</text>${arrows}${rects}<text class="arch-small" x="${total / 2}" y="211">BOUNDARIES · RESPONSIBILITIES · INTEGRATION</text></svg><div class="node-inspector" aria-live="polite"><div><span class="detail-label">COMPONENT ${String(activeNode + 1).padStart(2, "0")}</span><h4>${escapeHtml(selected[0])}</h4><p>${escapeHtml(selected[2] || selected[1] || "Component in the illustrated system flow.")}</p></div><div class="node-selector" aria-label="Select architecture component">${selector}</div></div></div>`;
  }

  function renderProject(project, index) {
    const metric = project.metric ? `<span class="project-metric">${escapeHtml(project.metric)}</span>` : "";
    return `<div class="project-summary"><div><span class="detail-label">SELECTED CASE STUDY</span><h3>${escapeHtml(project.title)}</h3>${metric}<p>${escapeHtml(project.summary)}</p></div><div class="project-facts"><span class="detail-label">MY CONTRIBUTION</span><p>${escapeHtml(project.role)}</p><span class="detail-label">OUTCOME</span><p>${escapeHtml(project.result)}</p></div></div><div class="arch-wrap"><div class="arch-title"><span>INTERACTIVE SYSTEM VIEW</span><span>ILLUSTRATIVE · NOT EMPLOYER SOURCE ARCHITECTURE</span></div>${renderArchitecture(project)}<p class="arch-note">This is a simplified, sanitised illustration of the responsibilities and integration described. It is not an employer's internal architecture, network, data model or implementation.</p></div>`;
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

  function openExperience(id, trigger, options = {}) {
    const item = experiences[id];
    if (!item) return;
    activeExperience = id;
    activeTab = options.tab || "overview";
    activeProject = Number.isInteger(options.project) ? Math.min(Math.max(options.project, 0), item.projects.length - 1) : 0;
    activeNode = 0;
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
    const project = button.dataset.project === undefined ? undefined : Number(button.dataset.project);
    const tab = button.dataset.tab || (project === undefined ? "overview" : "architecture");
    openExperience(button.dataset.open, button, { project, tab });
  }));
  tabs.forEach(tab => tab.addEventListener("click", () => { activeTab = tab.dataset.tab; renderTab(); }));
  content.addEventListener("click", event => {
    const projectButton = event.target.closest("[data-project-index]");
    if (projectButton) {
      activeProject = Number(projectButton.dataset.projectIndex);
      activeNode = 0;
      renderTab();
      return;
    }
    const nodeButton = event.target.closest("[data-node-index]");
    if (nodeButton) {
      activeNode = Number(nodeButton.dataset.nodeIndex);
      renderTab();
    }
  });
  content.addEventListener("keydown", event => {
    const node = event.target.closest(".arch-node");
    if (!node || (event.key !== "Enter" && event.key !== " ")) return;
    event.preventDefault();
    activeNode = Number(node.dataset.nodeIndex);
    renderTab();
    const nextNode = content.querySelector(`.arch-node[data-node-index="${activeNode}"]`);
    if (nextNode) nextNode.focus();
  });
  document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener("close", () => { if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus(); });
  document.getElementById("dialogNext").addEventListener("click", () => {
    const ids = Object.keys(experiences);
    const next = ids[(ids.indexOf(activeExperience) + 1) % ids.length];
    openExperience(next, lastTrigger);
  });

  const filters = [...document.querySelectorAll("[data-skill]")];
  const capabilityCards = [...document.querySelectorAll(".capability-card")];
  const experienceCards = [...document.querySelectorAll(".experience-card")];
  const skillFilterStatus = document.getElementById("skillFilterStatus");
  function applySkillFilter(skill, label) {
    filters.forEach(button => {
      const selected = button.dataset.skill === skill;
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
    });
    capabilityCards.forEach(card => {
      const skills = (card.dataset.skills || "").split(/\s+/).filter(Boolean);
      card.hidden = skill !== "all" && !skills.includes(skill);
    });
    experienceCards.forEach(card => {
      const skills = (card.dataset.capabilities || "").split(/\s+/).filter(Boolean);
      const match = skill === "all" || skills.includes(skill);
      card.classList.toggle("is-skill-related", skill !== "all" && match);
      card.classList.toggle("is-skill-muted", skill !== "all" && !match);
    });
    if (skillFilterStatus) {
      const related = experienceCards.filter(card => skill === "all" || (card.dataset.capabilities || "").split(/\s+/).includes(skill));
      const names = related.map(card => card.querySelector(".company-lockup strong")?.textContent.trim()).filter(Boolean);
      skillFilterStatus.textContent = skill === "all"
        ? "Showing all six strengths and the career examples connected to them."
        : `${label}: evidence across ${names.join(" · ") || "selected projects"}. Select an evidence link below to inspect the work.`;
    }
  }
  filters.forEach(button => button.addEventListener("click", () => applySkillFilter(button.dataset.skill, button.textContent.trim())));
  applySkillFilter("all", "All strengths");

  const executiveToggle = document.getElementById("executiveToggle");
  const executiveView = document.getElementById("executiveView");
  const main = document.getElementById("main");
  const portfolioSections = [...main.children].filter(child => child !== executiveView);
  function switchView(mode) {
    const showExecutive = mode === "executive";
    portfolioSections.forEach(section => { section.hidden = showExecutive; });
    executiveView.hidden = !showExecutive;
    executiveToggle.textContent = showExecutive ? "Interactive portfolio" : "1-page executive CV";
    executiveToggle.setAttribute("aria-expanded", String(showExecutive));
    document.body.classList.toggle("executive-mode", showExecutive);
    window.scrollTo(0, 0);
  }
  if (executiveToggle && executiveView) {
    executiveToggle.addEventListener("click", () => switchView(executiveView.hidden ? "executive" : "portfolio"));
    document.querySelectorAll("[data-return-portfolio]").forEach(button => button.addEventListener("click", () => switchView("portfolio")));
    const printButton = document.getElementById("printExecutiveView");
    if (printButton) printButton.addEventListener("click", () => window.print());
  }

  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("primaryNav");
  menuToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a, button").forEach(link => link.addEventListener("click", () => {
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

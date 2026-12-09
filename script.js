(() => {
  "use strict";

  const blueprints = {
    "cve-agent": {
      title: "AI-Assisted Dependency & CVE Remediation",
      kicker: "UBS · APPLIED AI ENGINEERING",
      subtitle: "A human-governed remediation workflow, supported by deterministic Nexus IQ data collection and reusable MCP capabilities.",
      width: 1120, height: 600,
      zones: [
        { x: 18, y: 48, w: 240, h: 500, label: "PROJECT INPUTS & EVIDENCE", tone: "grey" },
        { x: 278, y: 48, w: 425, h: 500, label: "AGENT-ORCHESTRATED WORKFLOW", tone: "blue" },
        { x: 723, y: 48, w: 379, h: 500, label: "REUSABLE MCP CAPABILITIES", tone: "green" }
      ],
      nodes: [
        { id:"request", x:40,y:100,w:195,h:74, label:"ENGINEERING REQUEST", title:"Remediation intent", body:"An engineer starts a remediation task and can set the vulnerability scope appropriate to the work." },
        { id:"project", x:40,y:230,w:195,h:76, label:"LOCAL PROJECT CONTEXT", title:"Project workspace", body:"The agent inspects the current project context and required configuration before proceeding." },
        { id:"nexus", x:40,y:390,w:195,h:84, label:"DETERMINISTIC COLLECTION", title:"Nexus IQ scan input", body:"A purpose-built script calls the required Nexus IQ APIs and prepares structured vulnerability and dependency guidance for the agent." },
        { id:"agent", x:310,y:100,w:195,h:82, label:"WORKFLOW DRIVER", title:"AI remediation agent", body:"The agent coordinates discovery, analysis, approval, changes and verification. It decides which reusable capabilities to invoke and when." },
        { id:"analysis", x:310,y:240,w:195,h:90, label:"DISCOVERY & RECOMMENDATION", title:"Dependency analysis", body:"The agent traces dependencies to their project origin—root, module or transitive—and evaluates changes against project context and guardrails." },
        { id:"approval", x:310,y:385,w:195,h:74, label:"HUMAN CONTROL POINT", title:"Engineer approval", body:"The workflow pauses while the engineer selects individual recommendations or approves the proposed set." },
        { id:"apply", x:540,y:385,w:140,h:74, label:"PHASE 2", title:"Apply & verify", body:"The agent applies only approved changes, then runs the appropriate build, test and dependency checks." },
        { id:"delivery", x:540,y:485,w:140,h:52, label:"OPTIONAL PHASE 3", title:"Commit · push · MR", body:"Source-control delivery is optional and happens only when requested." },
        { id:"mcp", x:750,y:100,w:325,h:78, label:"CAPABILITY BOUNDARY", title:"Custom MCP server", body:"The MCP server provides reusable, stack-agnostic engineering tools. It supports the agent; it does not own the remediation workflow." },
        { id:"tools", x:750,y:240,w:325,h:85, label:"STACK-AWARE TOOLS", title:"Detect stack · dependency insight · verify", body:"Reusable tools support technology detection, dependency analysis and build/test verification." },
        { id:"adapters", x:750,y:390,w:325,h:85, label:"IMPLEMENTATION LAYER", title:"Stack-specific adapters", body:"Adapters select the appropriate implementation for the detected technology stack, keeping stack-specific execution logic out of the agent's main workflow." }
      ],
      edges: [
        { from:"request",to:"agent",label:"intent",d:"M235 137 L310 137",lx:260,ly:126 },
        { from:"project",to:"analysis",label:"project context",d:"M235 268 L310 268",lx:252,ly:256 },
        { from:"nexus",to:"analysis",label:"structured scan data",d:"M235 432 C275 432 270 300 310 300",lx:245,ly:394 },
        { from:"agent",to:"analysis",label:"coordinate",d:"M407 182 L407 240",lx:419,ly:217 },
        { from:"analysis",to:"approval",label:"proposed changes",d:"M407 330 L407 385",lx:419,ly:363 },
        { from:"approval",to:"apply",label:"approved selection",d:"M505 422 L540 422",lx:510,ly:410 },
        { from:"apply",to:"delivery",label:"when requested",d:"M610 459 L610 485",lx:622,ly:476,dash:true},
        { from:"agent",to:"mcp",label:"tool invocation",d:"M505 140 C620 140 640 140 750 140",lx:620,ly:128,dash:true},
        { from:"mcp",to:"tools",label:"exposes",d:"M912 178 L912 240",lx:924,ly:216},
        { from:"tools",to:"adapters",label:"delegates by stack",d:"M912 325 L912 390",lx:924,ly:365},
        { from:"analysis",to:"tools",label:"reusable analysis tools",d:"M505 285 C620 285 640 282 750 282",lx:617,ly:273,dash:true},
        { from:"apply",to:"adapters",label:"stack-aware verification",d:"M680 422 L750 422",lx:683,ly:410,dash:true}
      ],
      outcome: "A reusable, human-in-the-loop remediation workflow that combines deterministic data gathering, AI-assisted analysis and stack-aware verification.",
      note: "The illustration intentionally omits repository credentials, configuration filenames, API details and internal execution instructions."
    },
    "lgtm": {
      title: "OpenTelemetry Instrumentation & LGTM Observability",
      kicker: "UBS · PLATFORM OBSERVABILITY",
      subtitle: "Java runtime instrumentation feeds three telemetry signal paths into Alloy and the LGTM backends.",
      width:1120,height:560,
      zones:[
        {x:18,y:48,w:260,h:455,label:"APPLICATION RUNTIME",tone:"grey"},
        {x:298,y:48,w:210,h:455,label:"TELEMETRY SIGNALS",tone:"blue"},
        {x:528,y:48,w:205,h:455,label:"COLLECTION & ROUTING",tone:"green"},
        {x:753,y:48,w:210,h:455,label:"LGTM BACKENDS",tone:"grey"},
        {x:982,y:48,w:120,h:455,label:"VISUALISE",tone:"blue"}
      ],
      nodes:[
        {id:"app",x:38,y:115,w:220,h:78,label:"SERVICE",title:"Java application",body:"The instrumented application emits application telemetry, including Micrometer metrics, logs and span/trace data."},
        {id:"agent",x:38,y:250,w:220,h:92,label:"JVM CONFIGURATION",title:"otel-javaagent.jar",body:"The OpenTelemetry Java agent is included in the application's JAVA_OPTS and performs runtime instrumentation."},
        {id:"ansible",x:38,y:400,w:220,h:70,label:"ONBOARDING AUTOMATION",title:"Ansible playbooks",body:"Customised Ansible playbooks support repeatable installation and onboarding of the Java agent and application telemetry configuration."},
        {id:"metrics",x:318,y:100,w:170,h:78,label:"SIGNAL 01",title:"Micrometer metrics",body:"Application metrics are produced through Micrometer instrumentation and exported as telemetry."},
        {id:"logs",x:318,y:222,w:170,h:78,label:"SIGNAL 02",title:"Application logs",body:"Log telemetry is collected from the instrumented application and sent to the collector layer."},
        {id:"traces",x:318,y:344,w:170,h:78,label:"SIGNAL 03",title:"Spans & traces",body:"Trace spans describe application execution and are sent through the same collection boundary."},
        {id:"alloy",x:548,y:220,w:165,h:100,label:"COLLECT · PROCESS · ROUTE",title:"Grafana Alloy",body:"Alloy receives the telemetry signals and routes each signal to its corresponding LGTM backend."},
        {id:"mimir",x:773,y:90,w:170,h:78,label:"METRICS BACKEND",title:"Mimir",body:"Stores and serves metrics for querying and visualisation."},
        {id:"loki",x:773,y:220,w:170,h:78,label:"LOGS BACKEND",title:"Loki",body:"Stores and serves application logs for querying and investigation."},
        {id:"tempo",x:773,y:350,w:170,h:78,label:"TRACES BACKEND",title:"Tempo",body:"Stores and serves distributed traces for request-flow analysis."},
        {id:"grafana",x:997,y:220,w:90,h:100,label:"OBSERVE",title:"Grafana",body:"Grafana provides the unified querying and visualisation experience across metrics, logs and traces."}
      ],
      edges:[
        {from:"app",to:"agent",label:"runtime instrumentation",d:"M148 193 L148 250",lx:160,ly:226},
        {from:"ansible",to:"agent",label:"onboard / configure",d:"M148 400 L148 342",lx:160,ly:372,dash:true},
        {from:"agent",to:"metrics",label:"metrics",d:"M258 275 C285 275 288 139 318 139",lx:277,ly:192},
        {from:"agent",to:"logs",label:"logs",d:"M258 295 L318 261",lx:282,ly:267},
        {from:"agent",to:"traces",label:"spans / traces",d:"M258 316 C285 316 288 383 318 383",lx:277,ly:354},
        {from:"metrics",to:"alloy",label:"OTLP",d:"M488 139 C520 139 518 250 548 250",lx:512,ly:175},
        {from:"logs",to:"alloy",label:"OTLP",d:"M488 261 L548 261",lx:512,ly:250},
        {from:"traces",to:"alloy",label:"OTLP",d:"M488 383 C520 383 518 290 548 290",lx:512,ly:355},
        {from:"alloy",to:"mimir",label:"metrics",d:"M713 245 C740 245 740 129 773 129",lx:738,ly:183},
        {from:"alloy",to:"loki",label:"logs",d:"M713 270 L773 259",lx:739,ly:253},
        {from:"alloy",to:"tempo",label:"traces",d:"M713 295 C740 295 740 389 773 389",lx:738,ly:350},
        {from:"mimir",to:"grafana",label:"query",d:"M943 129 C975 129 965 245 997 245",lx:967,ly:183,dash:true},
        {from:"loki",to:"grafana",label:"query",d:"M943 259 L997 259",lx:968,ly:247,dash:true},
        {from:"tempo",to:"grafana",label:"query",d:"M943 389 C975 389 965 295 997 295",lx:968,ly:350,dash:true}
      ],
      outcome:"A standardised telemetry path: Java agent instrumentation → Alloy collection and routing → Mimir, Loki and Tempo → Grafana.",
      note:"This shows the deployment you described: Alloy is the collector and routing layer. No separate OTel Collector hop is added to the diagram."
    },
    "loan-platform": {
      title:"Loan & Mortgage Migration Component",
      kicker:"UBS · JAVA BACKEND ENGINEERING",
      subtitle:"A dedicated migration component coordinates legacy data extraction and phased progression towards modern loan and mortgage APIs.",
      width:1120,height:570,
      zones:[
        {x:18,y:48,w:190,h:470,label:"ENTRY POINT",tone:"grey"},
        {x:228,y:48,w:500,h:470,label:"MIGRATION COMPONENT · YOUR ENGINEERING SCOPE",tone:"blue"},
        {x:748,y:48,w:170,h:470,label:"LEGACY ESTATE",tone:"grey"},
        {x:938,y:48,w:164,h:470,label:"MODERN ESTATE",tone:"green"}
      ],
      nodes:[
        {id:"client",x:36,y:168,w:154,h:78,label:"UPSTREAM ACCESS",title:"Migration request",body:"An upstream caller initiates or accesses the migration capability through the Cloud Gateway."},
        {id:"gateway",x:36,y:300,w:154,h:78,label:"EDGE / ACCESS",title:"Cloud Gateway",body:"The Cloud Gateway sits in front of the migration component and provides the entry boundary."},
        {id:"orchestrator",x:250,y:110,w:215,h:90,label:"JAVA COMPONENT",title:"Migration orchestrator",body:"Your component coordinates the migration, fetches source data from legacy systems and advances work through its internal processing phases."},
        {id:"kafka",x:250,y:270,w:215,h:84,label:"INTERNAL EVENT FLOW",title:"Kafka",body:"Kafka is used internally within the migration component to progress migration work through its various phases."},
        {id:"mongodb",x:500,y:115,w:200,h:80,label:"COMPONENT DATA STORE",title:"MongoDB",body:"MongoDB is part of the migration component's architecture and provides its persistence capability."},
        {id:"phases",x:500,y:280,w:200,h:90,label:"PHASED PROCESSING",title:"Migration phases",body:"The component moves migration work through multiple internal phases, coordinated using its Kafka-based event flow."},
        {id:"legacy",x:765,y:145,w:135,h:86,label:"SOURCE SYSTEMS",title:"Legacy loan &|mortgage systems",body:"The migration component fetches loan and mortgage data from the existing legacy systems."},
        {id:"mainframe",x:765,y:310,w:135,h:86,label:"LEGACY CONNECTIVITY",title:"Mainframe integration",body:"The legacy estate includes a mainframe integration layer as part of the source-side environment."},
        {id:"modern",x:954,y:145,w:132,h:100,label:"TARGET APIs · AZURE",title:"Modern loan &|mortgage services",body:"The migration component calls APIs exposed by the modern in-house loan and mortgage services built with Spring Boot on Azure."},
        {id:"downstream",x:954,y:335,w:132,h:78,label:"CONNECTED SYSTEMS",title:"Downstream systems",body:"The modern loan and mortgage services sit within a wider ecosystem of downstream systems."}
      ],
      edges:[
        {from:"client",to:"gateway",label:"entry",d:"M113 246 L113 300",lx:125,ly:280},
        {from:"gateway",to:"orchestrator",label:"routed request",d:"M190 339 C220 339 220 155 250 155",lx:210,ly:249},
        {from:"mainframe",to:"legacy",label:"legacy connectivity",d:"M832 310 L832 231",lx:843,ly:278,dash:true,both:true},
        {from:"legacy",to:"orchestrator",label:"fetch legacy data",d:"M765 187 C740 230 710 235 680 235 L500 235 C480 235 470 170 465 170",lx:575,ly:223},
        {from:"orchestrator",to:"kafka",label:"advance work",d:"M357 200 L357 270",lx:370,ly:241},
        {from:"kafka",to:"phases",label:"phase events",d:"M465 312 L500 325",lx:477,ly:300},
        {from:"orchestrator",to:"mongodb",label:"persistence",d:"M465 150 L500 150",lx:482,ly:137,dash:true},
        {from:"phases",to:"mongodb",label:"read / write",d:"M600 280 C600 235 600 235 600 195",lx:612,ly:239,dash:true},
        {from:"phases",to:"modern",label:"invoke service APIs",d:"M700 325 C745 430 900 440 920 440 C940 440 940 195 954 195",lx:790,ly:426},
        {from:"modern",to:"downstream",label:"ecosystem",d:"M1020 245 L1020 335",lx:1032,ly:294}
      ],
      outcome:"The migration component owns the migration workflow: Cloud Gateway entry, legacy data fetch, internal Kafka-driven phases, MongoDB persistence and calls to modern service APIs.",
      note:"The internal phase names and exact source/target connectivity are intentionally abstracted; the diagram shows the boundaries and responsibilities you confirmed."
    },
    "flowable": {
      title:"Flowable Task Workflow & Engineering Standards Uplift",
      kicker:"UBS · NON-FINANCIAL RISK PLATFORM ASSIGNMENT",
      subtitle:"A people-driven task lifecycle with assignment, execution, independent review and annual management reporting.",
      width:1120,height:570,
      zones:[
        {x:18,y:48,w:240,h:460,label:"BUSINESS PARTICIPANTS",tone:"grey"},
        {x:278,y:48,w:500,h:460,label:"WORKFLOW APPLICATION",tone:"blue"},
        {x:798,y:48,w:304,h:460,label:"ANNUAL REPORTING",tone:"green"}
      ],
      nodes:[
        {id:"owner",x:35,y:82,w:205,h:64,label:"TASK INITIATOR",title:"Task owner",body:"A user opens a task and assigns responsibility for the work."},
        {id:"assignee",x:35,y:178,w:205,h:64,label:"ASSIGNED PERSON",title:"Task contributor",body:"The assigned person carries out the task and submits the completed work for review."},
        {id:"reviewer",x:35,y:274,w:205,h:64,label:"FIRST REVIEW",title:"Assigned reviewer",body:"A reviewer receives the submitted work for an initial review."},
        {id:"reviewteam",x:35,y:370,w:205,h:64,label:"INTERNAL TEAM REVIEW",title:"Review team",body:"The work is subsequently reviewed by a different internal team."},
        {id:"ui",x:302,y:92,w:205,h:82,label:"USER EXPERIENCE",title:"Flowable-based UI",body:"The frontend supports task creation, assignment, work tracking and review interactions."},
        {id:"engine",x:552,y:92,w:205,h:82,label:"TASK LIFECYCLE",title:"Assignment & review flow",body:"The application coordinates task assignment and progression through the two review stages."},
        {id:"backend",x:427,y:270,w:205,h:82,label:"APPLICATION SERVICES",title:"Java · Spring Boot backend",body:"The Java Spring Boot backend supports the workflow application. Your contribution was to help the existing team adopt current engineering standards and practices."},
        {id:"rollup",x:823,y:155,w:205,h:82,label:"PERIODIC CONSOLIDATION",title:"Annual task roll-up",body:"Task outcomes accumulated throughout the year are consolidated for management reporting."},
        {id:"report",x:823,y:300,w:205,h:82,label:"MANAGEMENT OUTPUT",title:"Annual summary",body:"A summary of the year's tasks is prepared for senior management."},
        {id:"leadership",x:823,y:425,w:205,h:62,label:"AUDIENCE",title:"Senior leadership",body:"The annual summary is shared with management two levels below the CEO."}
      ],
      edges:[
        {from:"owner",to:"ui",label:"create & assign",d:"M240 114 L302 132",lx:252,ly:111},
        {from:"ui",to:"engine",label:"task workflow",d:"M507 133 L552 133",lx:516,ly:121},
        {from:"engine",to:"assignee",label:"assign work",d:"M552 152 C470 205 350 210 240 210",lx:382,ly:192},
        {from:"assignee",to:"reviewer",label:"submit for review",d:"M137 242 L137 274",lx:150,ly:263},
        {from:"reviewer",to:"reviewteam",label:"team review",d:"M137 338 L137 370",lx:150,ly:359},
        {from:"reviewteam",to:"rollup",label:"reviewed task outcomes",d:"M240 402 C420 470 690 460 823 196",lx:465,ly:452},
        {from:"rollup",to:"report",label:"annual summary",d:"M925 237 L925 300",lx:937,ly:275},
        {from:"report",to:"leadership",label:"management reporting",d:"M925 382 L925 425",lx:937,ly:410},
        {from:"backend",to:"ui",label:"application services",d:"M530 270 C530 220 405 220 405 174",lx:463,ly:230,dash:true},
        {from:"backend",to:"engine",label:"workflow integration",d:"M632 270 C700 245 655 215 655 174",lx:665,ly:242,dash:true}
      ],
      outcome:"A structured annual task lifecycle—from delegated work through independent review to management-level reporting—supported by Flowable and Java Spring Boot.",
      note:"Your role was an engineering standards and quality uplift assignment to an existing UBS team, not ownership of the full business platform."
    },
    "audit-trail": {
      title:"Central Business Audit Trail & CID Handling",
      kicker:"CREDIT SUISSE · COMPLIANCE & RISK",
      subtitle:"Shared libraries and a central service standardise business-event submission and protect client-identifying data.",
      width:1120,height:555,
      zones:[
        {x:18,y:48,w:230,h:450,label:"CONSUMING APPLICATIONS",tone:"grey"},
        {x:268,y:48,w:210,h:450,label:"REUSABLE INTEGRATION",tone:"blue"},
        {x:498,y:48,w:180,h:450,label:"TRANSPORT",tone:"grey"},
        {x:698,y:48,w:404,h:450,label:"CENTRAL AUDIT SERVICE",tone:"green"}
      ],
      nodes:[
        {id:"apps",x:38,y:125,w:190,h:78,label:"PRODUCERS",title:"Business applications",body:"Multiple consuming applications generate business audit events describing important actions and changes within their systems."},
        {id:"owner",x:38,y:350,w:190,h:78,label:"CID OWNER",title:"Owning application",body:"The application that owns the relevant business record may need to retrieve its CID again at a later point."},
        {id:"library",x:288,y:160,w:170,h:86,label:"COMMON LIBRARY",title:"Event construction",body:"The shared library standardises construction of business audit events and their submission, reducing repeated implementation in each application."},
        {id:"rest",x:518,y:100,w:140,h:72,label:"SYNCHRONOUS API",title:"REST",body:"One supported submission channel for applications integrating with the central service."},
        {id:"kafka",x:518,y:260,w:140,h:72,label:"EVENT TRANSPORT",title:"Kafka",body:"A second supported submission channel for applications integrating with the central service."},
        {id:"service",x:720,y:120,w:355,h:92,label:"CENTRAL MICROSERVICE",title:"Business audit-trail service",body:"The central service receives and manages business audit-trail records submitted by consuming applications."},
        {id:"events",x:720,y:265,w:165,h:86,label:"AUDIT RECORDS",title:"Business event trail",body:"Records provide an account of what happened within the originating application or system."},
        {id:"cid",x:910,y:265,w:165,h:86,label:"PROTECTED DATA",title:"Encrypted CID",body:"Client-identifying data is retained encrypted and can later be retrieved by the owning application when required."},
        {id:"cid-retrieval",x:720,y:405,w:355,h:65,label:"CONTROLLED RETRIEVAL",title:"CID retrieval capability",body:"The central service can return the encrypted CID to the owning application when it is needed later."}
      ],
      edges:[
        {from:"apps",to:"library",label:"business events + CID",d:"M228 164 C255 164 260 203 288 203",lx:242,ly:174},
        {from:"library",to:"rest",label:"REST submission",d:"M458 181 C485 181 490 136 518 136",lx:472,ly:148},
        {from:"library",to:"kafka",label:"Kafka submission",d:"M458 225 C485 225 490 296 518 296",lx:474,ly:263},
        {from:"rest",to:"service",label:"event intake",d:"M658 136 C685 136 690 166 720 166",lx:680,ly:128},
        {from:"kafka",to:"service",label:"event intake",d:"M658 296 C685 296 690 185 720 185",lx:681,ly:277},
        {from:"service",to:"events",label:"record event",d:"M815 212 L815 265",lx:827,ly:245},
        {from:"service",to:"cid",label:"protect CID",d:"M980 212 L980 265",lx:991,ly:245},
        {from:"owner",to:"cid-retrieval",label:"CID retrieval request",d:"M228 390 C390 390 560 418 720 418",lx:425,ly:405,dash:true},
        {from:"cid",to:"cid-retrieval",label:"lookup on request",d:"M992 351 L992 405",lx:1003,ly:383},
        {from:"cid-retrieval",to:"owner",label:"encrypted CID returned",d:"M720 455 C560 455 390 425 228 408",lx:440,ly:448}
      ],
      outcome:"A reusable business audit capability with two submission channels, consistent event construction and encrypted CID retrieval by the owning application.",
      note:"Business audit trail and archival are separate capabilities. This diagram deliberately contains no document-archival flow."
    },
    "archival": {
      title:"Enterprise Document Archival Service",
      kicker:"CREDIT SUISSE · SHARED PLATFORM SERVICES",
      subtitle:"A REST-facing microservice shields client applications from a mainframe archive interface and normalises diverse files into PDF.",
      width:1120,height:565,
      zones:[
        {x:18,y:48,w:190,h:465,label:"CLIENT APPLICATIONS",tone:"grey"},
        {x:228,y:48,w:205,h:465,label:"SERVICE INTERFACE",tone:"blue"},
        {x:453,y:48,w:420,h:465,label:"DOCUMENT PROCESSING",tone:"green"},
        {x:893,y:48,w:209,h:465,label:"ARCHIVAL PLATFORM",tone:"grey"}
      ],
      nodes:[
        {id:"clients",x:38,y:170,w:150,h:105,label:"PRODUCERS",title:"Client applications",body:"Applications submit documents of different file types for archival without implementing the internal mainframe interface themselves."},
        {id:"api",x:248,y:180,w:165,h:84,label:"REST INTERFACE",title:"Archival API",body:"The microservice exposes REST APIs through which client applications submit content for archival."},
        {id:"ingest",x:475,y:110,w:180,h:90,label:"INGESTION",title:"File intake & extraction",body:"The service accepts varied file types and extracts nested messages and documents where required."},
        {id:"msg",x:675,y:105,w:175,h:100,label:"COMPLEX EMAIL PATH",title:"Outlook MSG handling",body:"Outlook messages may contain nested messages and documents. These are extracted and converted as part of the archival preparation process."},
        {id:"pdf",x:475,y:285,w:180,h:90,label:"NORMALISATION",title:"PDF conversion",body:"Supported document types—including email messages and nested attachments—are converted to PDF before archival."},
        {id:"adapter",x:675,y:285,w:175,h:90,label:"FORMAT ADAPTATION",title:"Archive adapter",body:"The service converts the prepared content into the format expected by the internal mainframe archival system."},
        {id:"archive",x:918,y:190,w:160,h:105,label:"INTERNAL PLATFORM",title:"Mainframe archive",body:"The existing enterprise archival platform remains the final destination; the microservice handles the client-facing REST interface and format adaptation."},
        {id:"formats",x:475,y:420,w:375,h:58,label:"EXAMPLE INPUT FORMATS",title:"MSG · Word · Excel · TXT · other files",body:"The service was designed to handle varied client file types rather than requiring every application to convert documents itself."}
      ],
      edges:[
        {from:"clients",to:"api",label:"documents",d:"M188 222 L248 222",lx:202,ly:210},
        {from:"api",to:"ingest",label:"REST payload",d:"M413 222 C445 222 445 155 475 155",lx:430,ly:197},
        {from:"ingest",to:"msg",label:"nested email content",d:"M655 155 L675 155",lx:660,ly:142},
        {from:"ingest",to:"pdf",label:"extract & convert",d:"M565 200 L565 285",lx:577,ly:249},
        {from:"msg",to:"pdf",label:"messages / attachments to PDF",d:"M675 205 C655 245 635 245 620 285",lx:635,ly:247},
        {from:"pdf",to:"adapter",label:"PDF output",d:"M655 330 L675 330",lx:659,ly:318},
        {from:"adapter",to:"archive",label:"archive-format payload",d:"M850 330 C890 330 880 245 918 245",lx:866,ly:300}
      ],
      outcome:"Client applications use a simple REST contract while the service handles file extraction, PDF normalisation and adaptation to the internal archival interface.",
      note:"This architecture is distinct from the business audit-trail service. Nested Outlook messages and attachments are highlighted because they required particularly complex conversion handling."
    },
    "f2b": {
      title:"Front-to-Back Integration with Temenos T24",
      kicker:"CREDIT SUISSE · WEALTH MANAGEMENT",
      subtitle:"A one-way, asynchronous Java integration component transforms Front-system data for the Temenos T24 Back system.",
      width:1120,height:560,
      zones:[
        {x:18,y:48,w:185,h:450,label:"FRONT SYSTEM",tone:"grey"},
        {x:223,y:48,w:165,h:450,label:"ASYNC TRANSPORT",tone:"blue"},
        {x:408,y:48,w:470,h:450,label:"F2B JAVA COMPONENT",tone:"green"},
        {x:898,y:48,w:204,h:450,label:"CORE BANKING",tone:"grey"}
      ],
      nodes:[
        {id:"front",x:38,y:205,w:145,h:90,label:"SOURCE",title:"CS Front system",body:"The custom Credit Suisse Front system is the source of the data synchronised by the F2B component."},
        {id:"kafka",x:243,y:205,w:125,h:90,label:"ASYNCHRONOUS",title:"Kafka",body:"Kafka carries the one-way asynchronous integration flow from the Front system towards the F2B component."},
        {id:"consume",x:430,y:105,w:205,h:78,label:"F2B PROCESSING",title:"Consume & interpret",body:"The F2B Java component consumes the incoming data and prepares it for the Back-system interface."},
        {id:"transform",x:665,y:105,w:190,h:100,label:"DATA ENGINEERING",title:"Map · validate · transform",body:"The component performs the mapping, validation and transformation required between the Front and Back system models."},
        {id:"retry",x:548,y:295,w:210,h:90,label:"RESILIENCE",title:"Retry & error handling",body:"Retry and error handling are implemented within the F2B component itself."},
        {id:"interface",x:918,y:105,w:165,h:92,label:"JAVA INTEGRATION",title:"Temenos Java interface",body:"The F2B component uses the vendor-provided Temenos Java interface to integrate with T24. The work is in the F2B component, not T24 internals."},
        {id:"t24",x:918,y:310,w:165,h:90,label:"BACK SYSTEM",title:"Temenos T24",body:"Temenos T24 is the receiving Back system in this one-way synchronisation flow."}
      ],
      edges:[
        {from:"front",to:"kafka",label:"publish data",d:"M183 250 L243 250",lx:195,ly:238},
        {from:"kafka",to:"consume",label:"consume asynchronously",d:"M368 250 C400 250 400 144 430 144",lx:385,ly:207},
        {from:"consume",to:"transform",label:"source payload",d:"M635 144 L665 144",lx:640,ly:132},
        {from:"transform",to:"interface",label:"mapped data",d:"M855 155 C885 155 885 151 918 151",lx:878,ly:140},
        {from:"interface",to:"t24",label:"one-way update",d:"M1000 197 L1000 310",lx:1012,ly:260},
        {from:"transform",to:"retry",label:"exception / retry path",d:"M760 205 C760 250 653 250 653 295",lx:700,ly:250,dash:true},
        {from:"retry",to:"consume",label:"retry within F2B",d:"M548 340 C475 340 480 220 530 183",lx:470,ly:294,dash:true}
      ],
      outcome:"A dedicated asynchronous integration component that owns the translation and resilience work between the custom Front system and Temenos T24.",
      note:"The flow is intentionally one-way. No return synchronisation path is shown."
    },
    "options-routing": {
      title:"Low-Latency Options Routing Engine",
      kicker:"CITIBANK · INVESTMENT BANKING",
      subtitle:"Trader-entered orders are evaluated by Java routing strategies to seek the best available price and liquidity across exchange destinations.",
      width:1120,height:555,
      zones:[
        {x:18,y:48,w:190,h:450,label:"ORDER ORIGIN",tone:"grey"},
        {x:228,y:48,w:680,h:450,label:"LOW-LATENCY JAVA ROUTING",tone:"blue"},
        {x:918,y:48,w:184,h:450,label:"EXECUTION DESTINATIONS",tone:"green"}
      ],
      nodes:[
        {id:"trader",x:38,y:205,w:150,h:90,label:"TRADING USER",title:"Citi trader",body:"Traders use the trading software to enter options orders into the routing workflow."},
        {id:"intake",x:250,y:205,w:205,h:90,label:"ORDER INTAKE",title:"Order processing",body:"The Java system receives and processes trader-entered options orders."},
        {id:"engine",x:500,y:120,w:205,h:100,label:"ROUTING DECISION",title:"Strategy-based routing",body:"The routing engine applies different strategies to choose among exchange destinations, targeting the best possible price and liquidity."},
        {id:"runtime",x:500,y:310,w:205,h:90,label:"PERFORMANCE ENGINEERING",title:"Lock-free Java concurrency",body:"The implementation used lock-free concurrency techniques and operated against sub-millisecond p99 latency expectations."},
        {id:"lbm",x:250,y:420,w:205,h:70,label:"MESSAGING TECHNOLOGY",title:"29West / LBM",body:"29West / LBM was part of the messaging infrastructure. The exact message types and topology are not represented because those details are not confirmed."},
        {id:"venue1",x:948,y:105,w:135,h:78,label:"ROUTE TARGET",title:"Exchange A",body:"A representative exchange destination. The actual exchange names are intentionally omitted."},
        {id:"venue2",x:948,y:220,w:135,h:78,label:"ROUTE TARGET",title:"Exchange B",body:"A representative exchange destination. The actual exchange names are intentionally omitted."},
        {id:"venue3",x:948,y:335,w:135,h:78,label:"ROUTE TARGET",title:"Exchange C",body:"A representative exchange destination. The actual exchange names are intentionally omitted."}
      ],
      edges:[
        {from:"trader",to:"intake",label:"options order",d:"M188 250 L250 250",lx:199,ly:238},
        {from:"intake",to:"engine",label:"order context",d:"M455 250 C480 250 475 170 500 170",lx:465,ly:211},
        {from:"engine",to:"venue1",label:"route by strategy",d:"M705 150 C820 150 830 144 948 144",lx:820,ly:133},
        {from:"engine",to:"venue2",label:"route by strategy",d:"M705 170 C820 170 830 259 948 259",lx:817,ly:211},
        {from:"engine",to:"venue3",label:"route by strategy",d:"M705 190 C820 190 830 374 948 374",lx:818,ly:294},
        {from:"engine",to:"lbm",label:"messaging association · direction abstracted",d:"M510 220 C480 300 420 355 352 420",lx:405,ly:335,dash:true,both:true},
        {from:"runtime",to:"engine",label:"latency-aware execution",d:"M602 310 L602 220",lx:614,ly:276,dash:true}
      ],
      outcome:"Strategy-based options routing using Java, lock-free concurrency and 29West / LBM messaging under sub-millisecond p99 latency expectations.",
      note:"Exchange destinations are generic. The LBM node indicates the messaging technology without guessing which specific message types it carried."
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
    const selected = blueprint.nodes.find(node => node.id === selectedNode) || blueprint.nodes[0];
    if (!blueprint.nodes.some(node => node.id === selectedNode)) selectedNode = blueprint.nodes[0].id;
    const esc = escapeHtml;
    const zoneMarkup = (blueprint.zones || []).map(zone => `
      <g class="diagram-zone zone-${esc(zone.tone || "grey")}">
        <rect x="${zone.x}" y="${zone.y}" width="${zone.w}" height="${zone.h}" rx="3" />
        <text x="${zone.x + 12}" y="${zone.y + 22}" class="svg-zone-label">${esc(zone.label)}</text>
      </g>`).join("");
    const edgeMarkup = (blueprint.edges || []).map(edge => `
      <g class="diagram-edge ${edge.dash ? "is-dashed" : ""}">
        <path d="${esc(edge.d)}" ${edge.both ? 'marker-start="url(#arrow-muted)" marker-end="url(#arrow-muted)"' : `marker-end="url(#arrow-${edge.dash ? "muted" : "blue"})"`} />
        ${edge.label ? `<text x="${edge.lx}" y="${edge.ly}" class="svg-edge-label">${esc(edge.label)}</text>` : ""}
      </g>`).join("");
    const nodeMarkup = blueprint.nodes.map(node => {
      const lines = (node.title || "").split("|");
      const titleMarkup = lines.map((line, index) => `<text x="13" y="${43 + index * 16}" class="svg-node-title">${esc(line)}</text>`).join("");
      return `
        <g class="architecture-node-svg ${node.id === selectedNode ? "is-selected" : ""}" data-svg-node="${esc(node.id)}" tabindex="0" role="button" aria-pressed="${node.id === selectedNode}" aria-label="Inspect ${esc(node.title.replaceAll("|", " "))}">
          <rect class="svg-node-box" width="${node.w}" height="${node.h}" rx="3" />
          <rect class="svg-node-accent" width="4" height="${node.h}" rx="1" />
          <text x="13" y="20" class="svg-node-label">${esc(node.label)}</text>
          ${titleMarkup}
        </g>`.replace('<g class="architecture-node-svg', `<g transform="translate(${node.x} ${node.y})" class="architecture-node-svg`);
    }).join("");
    const svg = `
      <div class="diagram-stage" role="region" aria-label="${esc(blueprint.title)} diagram. Select a component to inspect it.">
        <svg class="architecture-svg" viewBox="0 0 ${blueprint.width || 1120} ${blueprint.height || 560}" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="Interactive system architecture diagram">
          <defs>
            <marker id="arrow-blue" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#0f62fe" /></marker>
            <marker id="arrow-muted" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 z" fill="#7b8794" /></marker>
          </defs>
          <rect class="svg-canvas-bg" x="0" y="0" width="${blueprint.width || 1120}" height="${blueprint.height || 560}" />
          ${zoneMarkup}${edgeMarkup}${nodeMarkup}
        </svg>
      </div>
      <div class="diagram-legend"><span><i class="legend-line"></i> Primary workflow / data flow</span><span><i class="legend-line is-dashed"></i> Supporting or orchestration path</span><span class="legend-hint">Select any component for detail</span></div>`;
    const selectedNodeData = blueprint.nodes.find(node => node.id === selectedNode) || blueprint.nodes[0];
    dialogTitle.textContent = blueprint.title;
    dialogKicker.textContent = blueprint.kicker;
    dialogSubtitle.textContent = blueprint.subtitle;
    dialogBody.innerHTML = `
      ${svg}
      <div class="diagram-detail-grid">
        <div class="node-inspector" aria-live="polite">
          <span class="micro-label">SELECTED COMPONENT · ${esc(selectedNodeData.label)}</span>
          <h3>${esc(selectedNodeData.title.replaceAll("|", " "))}</h3>
          <p>${esc(selectedNodeData.body)}</p>
        </div>
        <div class="blueprint-outcome"><span class="micro-label">SYSTEM-LEVEL PICTURE</span><p>${esc(blueprint.outcome)}</p></div>
      </div>
      ${blueprint.note ? `<p class="diagram-note">${esc(blueprint.note)}</p>` : ""}`;
    if (typeof dialog.showModal === "function" && !dialog.open) dialog.showModal();
    else if (!dialog.open) dialog.setAttribute("open", "open");
  }

  document.querySelectorAll("[data-blueprint]").forEach(button => button.addEventListener("click", () => {
    const id = button.dataset.blueprint;
    selectedNode = 0;
    renderBlueprint(id);
  }));
  dialogBody.addEventListener("click", event => {
    const node = event.target.closest("[data-svg-node]");
    if (!node || !activeBlueprint) return;
    selectedNode = node.dataset.svgNode;
    renderBlueprint(activeBlueprint);
  });
  dialogBody.addEventListener("keydown", event => {
    const node = event.target.closest("[data-svg-node]");
    if (!node || !activeBlueprint) return;
    if (!["Enter", " ", "ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(event.key)) return;
    event.preventDefault();
    const list = blueprints[activeBlueprint].nodes;
    const current = list.findIndex(item => item.id === node.dataset.svgNode);
    if (["Enter", " "].includes(event.key)) {
      selectedNode = node.dataset.svgNode;
    } else {
      const delta = ["ArrowRight", "ArrowDown"].includes(event.key) ? 1 : -1;
      selectedNode = list[(current + delta + list.length) % list.length].id;
    }
    renderBlueprint(activeBlueprint);
    dialogBody.querySelector(`[data-svg-node="${selectedNode}"]`)?.focus();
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

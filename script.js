(() => {
  "use strict";

  // Canonical public contact address. Keep this aligned with index.html mailto links.
  const PUBLIC_CONTACT_EMAIL = "alhad.joshi@thoughtful-engineering.aleeas.com";

  const blueprints = {
    "cve-agent": {
      title: "AI-Assisted Dependency Remediation",
      kicker: "UBS · CUSTOM AI AGENT + MCP SERVER",
      subtitle: "A custom AI remediation agent built alongside a reusable MCP server: the agent orchestrates the workflow, while the server exposes stack-aware engineering capabilities.",
      width: 1120, height: 590,
      zones: [
        { x: 18, y: 48, w: 240, h: 490, label: "ENGINEERING CONTEXT", tone: "grey" },
        { x: 278, y: 48, w: 425, h: 490, label: "AI-ASSISTED WORKFLOW", tone: "blue" },
        { x: 723, y: 48, w: 379, h: 490, label: "CUSTOM MCP SERVER + TOOLS", tone: "green" }
      ],
      nodes: [
        { id:"request", x:40,y:100,w:195,h:74, label:"ENGINEERING REQUEST", title:"Remediation scope", body:"An engineer defines the work to be addressed. The illustration intentionally abstracts project-specific policies and configuration." },
        { id:"project", x:40,y:230,w:195,h:76, label:"PROJECT CONTEXT", title:"Application workspace", body:"The workflow considers the structure and dependency context of the application being maintained." },
        { id:"findings", x:40,y:390,w:195,h:84, label:"SECURITY INTELLIGENCE", title:"Vulnerability findings", body:"Structured dependency and security information provides evidence for the remediation workflow. Source systems and integration details are abstracted." },
        { id:"agent", x:310,y:100,w:195,h:82, label:"CUSTOM AI AGENT · BUILT", title:"Dependency remediation|agent", body:"A purpose-built AI agent developed to orchestrate the remediation lifecycle: interpret findings, assess dependencies, prepare proposed changes, request engineer approval and coordinate verification." },
        { id:"analysis", x:310,y:240,w:195,h:90, label:"ENGINEERING ANALYSIS", title:"Dependency assessment", body:"The workflow assesses dependency context, evaluates candidate updates and applies engineering guardrails before proposing a change." },
        { id:"approval", x:310,y:385,w:195,h:74, label:"HUMAN CONTROL POINT", title:"Engineer review", body:"An engineer reviews the proposed remediation and chooses which changes should proceed." },
        { id:"apply", x:540,y:385,w:140,h:74, label:"CONTROLLED CHANGE", title:"Apply & verify", body:"Approved changes are applied and checked through the appropriate build, test and dependency-verification activities." },
        { id:"delivery", x:540,y:485,w:140,h:52, label:"OPTIONAL DELIVERY", title:"Source control", body:"Delivery steps remain subject to engineer direction and normal review controls." },
        { id:"mcp", x:750,y:100,w:325,h:78, label:"CUSTOM MCP SERVER · BUILT", title:"Engineering capability server", body:"A custom Model Context Protocol server designed and built to give the agent access to reusable engineering operations through a consistent tool interface." },
        { id:"tools", x:750,y:240,w:325,h:85, label:"REUSABLE SERVER CAPABILITIES", title:"Detect · assess · verify", body:"The server exposes common operations for technology detection, dependency insight and build/test verification." },
        { id:"adapters", x:750,y:390,w:325,h:85, label:"TECHNOLOGY ADAPTATION", title:"Stack-aware adapters", body:"Technology-specific adapters implement the reusable capabilities behind the common MCP interface, keeping the agent independent of individual stack details." }
      ],
      edges: [
        { from:"request",to:"agent",label:"work intent",d:"M235 137 L310 137",lx:260,ly:126 },
        { from:"project",to:"analysis",label:"application context",d:"M235 268 L310 268",lx:247,ly:256 },
        { from:"findings",to:"analysis",label:"structured evidence",d:"M235 432 C275 432 270 300 310 300",lx:245,ly:394 },
        { from:"agent",to:"analysis",label:"coordinate",d:"M407 182 L407 240",lx:419,ly:217 },
        { from:"analysis",to:"approval",label:"proposed change",d:"M407 330 L407 385",lx:419,ly:363 },
        { from:"approval",to:"apply",label:"approved scope",d:"M505 422 L540 422",lx:510,ly:410 },
        { from:"apply",to:"delivery",label:"when requested",d:"M610 459 L610 485",lx:622,ly:476,dash:true},
        { from:"agent",to:"mcp",label:"agent invokes MCP tools",d:"M505 140 C620 140 640 140 750 140",lx:606,ly:128,dash:true},
        { from:"mcp",to:"tools",label:"exposes tools",d:"M912 178 L912 240",lx:924,ly:216},
        { from:"tools",to:"adapters",label:"stack-specific dispatch",d:"M912 325 L912 390",lx:924,ly:365},
        { from:"analysis",to:"tools",label:"dependency insight",d:"M505 285 C620 285 640 282 750 282",lx:617,ly:273,dash:true},
        { from:"apply",to:"adapters",label:"verification",d:"M680 422 L750 422",lx:683,ly:410,dash:true}
      ],
      outcome: "The system pairs two components built for this workflow: a purpose-built AI agent for remediation orchestration and a custom MCP server for reusable, stack-aware engineering capabilities.",
      note: "Employer-specific platforms, configuration, integration endpoints and operational policies are intentionally abstracted."
    },
    "lgtm": {
      title: "Application Observability Architecture",
      kicker: "UBS · PLATFORM OBSERVABILITY",
      subtitle: "A standardised instrumentation and telemetry pipeline makes application behaviour observable across three signal types.",
      width:1120,height:560,
      zones:[
        {x:18,y:48,w:220,h:455,label:"APPLICATIONS",tone:"grey"},
        {x:258,y:48,w:190,h:455,label:"INSTRUMENTATION",tone:"blue"},
        {x:468,y:48,w:190,h:455,label:"TELEMETRY PIPELINE",tone:"green"},
        {x:678,y:48,w:260,h:455,label:"OBSERVABILITY STORES",tone:"grey"},
        {x:958,y:48,w:144,h:455,label:"OPERATIONS VIEW",tone:"blue"}
      ],
      nodes:[
        {id:"app",x:38,y:155,w:180,h:88,label:"SERVICE RUNTIME",title:"Java applications",body:"Application services produce operational telemetry as part of normal execution."},
        {id:"automation",x:38,y:350,w:180,h:78,label:"ONBOARDING",title:"Deployment automation",body:"Repeatable onboarding supports consistent instrumentation and telemetry configuration across services."},
        {id:"instrument",x:278,y:155,w:150,h:88,label:"STANDARDISED SIGNALS",title:"OpenTelemetry",body:"Instrumentation captures application signals without requiring each service to implement a separate observability pipeline."},
        {id:"metrics",x:488,y:90,w:150,h:72,label:"SIGNAL 01",title:"Metrics",body:"Measurements expose service behaviour and operational trends."},
        {id:"logs",x:488,y:220,w:150,h:72,label:"SIGNAL 02",title:"Logs",body:"Event records support investigation and operational troubleshooting."},
        {id:"traces",x:488,y:350,w:150,h:72,label:"SIGNAL 03",title:"Traces",body:"Execution spans help explain request paths and service interactions."},
        {id:"collector",x:698,y:210,w:220,h:100,label:"COLLECT · PROCESS · ROUTE",title:"Telemetry pipeline",body:"A central collection and routing layer directs each signal to the appropriate observability backend."},
        {id:"metricstore",x:698,y:80,w:110,h:72,label:"TIME SERIES",title:"Metrics store",body:"Stores metrics for querying and trend analysis."},
        {id:"logstore",x:828,y:80,w:90,h:72,label:"EVENTS",title:"Log store",body:"Stores log data for search and investigation."},
        {id:"tracestore",x:698,y:365,w:220,h:72,label:"TRACE DATA",title:"Trace store",body:"Stores distributed trace data for request-flow analysis."},
        {id:"observe",x:978,y:205,w:104,h:110,label:"UNIFIED VIEW",title:"Observability UI",body:"Engineering teams explore metrics, logs and traces through a unified operational view."}
      ],
      edges:[
        {from:"app",to:"instrument",label:"runtime signals",d:"M218 199 L278 199",lx:229,ly:187},
        {from:"automation",to:"instrument",label:"onboard",d:"M218 389 C250 389 250 243 278 243",lx:232,ly:330,dash:true},
        {from:"instrument",to:"metrics",label:"metrics",d:"M428 199 C458 199 458 126 488 126",lx:442,ly:169},
        {from:"instrument",to:"logs",label:"logs",d:"M428 199 L488 256",lx:445,ly:224},
        {from:"instrument",to:"traces",label:"traces",d:"M428 199 C458 199 458 386 488 386",lx:443,ly:333},
        {from:"metrics",to:"collector",label:"signal flow",d:"M638 126 C670 126 670 235 698 235",lx:650,ly:169},
        {from:"logs",to:"collector",label:"signal flow",d:"M638 256 L698 256",lx:650,ly:244},
        {from:"traces",to:"collector",label:"signal flow",d:"M638 386 C670 386 670 285 698 285",lx:650,ly:344},
        {from:"collector",to:"metricstore",label:"metrics",d:"M808 210 C808 185 753 185 753 152",lx:767,ly:178},
        {from:"collector",to:"logstore",label:"logs",d:"M850 210 C850 185 873 185 873 152",lx:863,ly:178},
        {from:"collector",to:"tracestore",label:"traces",d:"M808 310 L808 365",lx:820,ly:343},
        {from:"metricstore",to:"observe",label:"query",d:"M808 116 C940 116 940 235 978 235",lx:916,ly:145,dash:true},
        {from:"logstore",to:"observe",label:"query",d:"M918 116 C950 116 950 255 978 255",lx:933,ly:173,dash:true},
        {from:"tracestore",to:"observe",label:"query",d:"M918 401 C950 401 950 285 978 285",lx:934,ly:366,dash:true}
      ],
      outcome:"A repeatable observability pattern for instrumenting applications, routing metrics, logs and traces, and bringing operational signals together for engineers.",
      note:"The diagram illustrates the observability concepts and signal flow. Employer-specific runtime settings, collector configuration and backend topology are intentionally abstracted."
    },
    "loan-platform": {
      title:"Legacy-to-Modern Platform Migration",
      kicker:"UBS · JAVA BACKEND ENGINEERING",
      subtitle:"A dedicated migration service coordinates source-data extraction and phased progression towards modern business services.",
      width:1120,height:570,
      zones:[
        {x:18,y:48,w:175,h:470,label:"ACCESS BOUNDARY",tone:"grey"},
        {x:213,y:48,w:515,h:470,label:"MIGRATION SERVICE",tone:"blue"},
        {x:748,y:48,w:165,h:470,label:"SOURCE PLATFORMS",tone:"grey"},
        {x:933,y:48,w:169,h:470,label:"TARGET SERVICES",tone:"green"}
      ],
      nodes:[
        {id:"client",x:36,y:220,w:139,h:82,label:"ENTRY POINT",title:"Gateway",body:"A gateway provides the access boundary in front of the migration capability."},
        {id:"orchestrator",x:235,y:105,w:215,h:90,label:"JAVA SERVICE",title:"Migration coordinator",body:"The component owns the migration workflow, obtains source data and coordinates progression towards modern services."},
        {id:"events",x:235,y:285,w:215,h:84,label:"EVENT-DRIVEN FLOW",title:"Migration stages",body:"Internal messaging advances migration work through multiple processing stages."},
        {id:"state",x:500,y:105,w:200,h:80,label:"PERSISTENCE",title:"Migration state store",body:"A component-owned data store maintains the state needed to coordinate migration work."},
        {id:"processing",x:500,y:285,w:200,h:90,label:"PHASED PROCESSING",title:"Stage execution",body:"Processing stages act on extracted data and prepare it for the target business services."},
        {id:"legacy",x:763,y:185,w:135,h:100,label:"SOURCE",title:"Legacy platforms",body:"The migration component retrieves the required loan and mortgage data from existing source platforms."},
        {id:"modern",x:948,y:185,w:139,h:100,label:"TARGET",title:"Modern business APIs",body:"The migration component invokes APIs exposed by the modern loan and mortgage services."}
      ],
      edges:[
        {from:"client",to:"orchestrator",label:"routed access",d:"M175 261 C205 261 205 150 235 150",lx:190,ly:216},
        {from:"legacy",to:"orchestrator",label:"retrieve source data",d:"M763 235 C735 235 730 235 700 235 L470 235 C460 235 450 170 450 150",lx:565,ly:223},
        {from:"orchestrator",to:"events",label:"advance workflow",d:"M342 195 L342 285",lx:354,ly:242},
        {from:"orchestrator",to:"state",label:"persist progress",d:"M450 150 L500 150",lx:462,ly:138,dash:true},
        {from:"events",to:"processing",label:"stage events",d:"M450 327 L500 327",lx:460,ly:315},
        {from:"processing",to:"state",label:"read / update state",d:"M600 285 C600 235 600 235 600 185",lx:612,ly:238,dash:true},
        {from:"processing",to:"modern",label:"invoke target APIs",d:"M700 330 C760 445 915 440 930 440 C945 440 945 235 948 235",lx:800,ly:421}
      ],
      outcome:"Your component sits between legacy data sources and modern business services, coordinating migration stages and maintaining the state needed to progress the work.",
      note:"Specific gateway products, messaging technology, database technology, source integrations and target-system topology are intentionally abstracted."
    },
    "flowable": {
      title:"Enterprise Risk Task Workflow",
      kicker:"UBS · ENGINEERING STANDARDS ASSIGNMENT",
      subtitle:"A workflow-driven task platform supports assignment, execution, review and management-level reporting.",
      width:1120,height:570,
      zones:[
        {x:18,y:48,w:240,h:460,label:"BUSINESS PARTICIPANTS",tone:"grey"},
        {x:278,y:48,w:500,h:460,label:"WORKFLOW PLATFORM",tone:"blue"},
        {x:798,y:48,w:304,h:460,label:"REPORTING",tone:"green"}
      ],
      nodes:[
        {id:"owner",x:35,y:82,w:205,h:64,label:"TASK INITIATION",title:"Task owner",body:"A business user creates a task and assigns responsibility for the work."},
        {id:"assignee",x:35,y:178,w:205,h:64,label:"TASK EXECUTION",title:"Work owner",body:"The assigned person carries out the work and submits it into the review process."},
        {id:"reviewer",x:35,y:274,w:205,h:64,label:"REVIEW",title:"Reviewer",body:"A reviewer assesses the submitted work and provides feedback or a decision."},
        {id:"reviewteam",x:35,y:370,w:205,h:64,label:"SECONDARY REVIEW",title:"Review function",body:"A further review step is performed by the relevant internal function."},
        {id:"ui",x:302,y:92,w:205,h:82,label:"USER EXPERIENCE",title:"Workflow interface",body:"The user-facing application supports task creation, assignment, progress and review."},
        {id:"engine",x:552,y:92,w:205,h:82,label:"PROCESS COORDINATION",title:"Task lifecycle",body:"Workflow capabilities coordinate task state and movement between the people involved."},
        {id:"backend",x:427,y:270,w:205,h:82,label:"APPLICATION SERVICES",title:"Java service layer",body:"Application services support the workflow experience. The assignment focused on helping the existing team strengthen engineering standards and practices."},
        {id:"rollup",x:823,y:155,w:205,h:82,label:"PERIODIC CONSOLIDATION",title:"Management reporting",body:"Completed work is consolidated into a periodic summary for management visibility."},
        {id:"report",x:823,y:320,w:205,h:82,label:"REPORTING OUTPUT",title:"Portfolio summary",body:"A consolidated view gives management a summary of work completed across the reporting period."}
      ],
      edges:[
        {from:"owner",to:"ui",label:"create & assign",d:"M240 114 L302 132",lx:252,ly:111},
        {from:"ui",to:"engine",label:"workflow request",d:"M507 133 L552 133",lx:516,ly:121},
        {from:"engine",to:"assignee",label:"assign work",d:"M552 152 C470 205 350 210 240 210",lx:382,ly:192},
        {from:"assignee",to:"reviewer",label:"submit for review",d:"M137 242 L137 274",lx:150,ly:263},
        {from:"reviewer",to:"reviewteam",label:"further review",d:"M137 338 L137 370",lx:150,ly:359},
        {from:"reviewteam",to:"rollup",label:"completed work",d:"M240 402 C420 470 690 460 823 196",lx:465,ly:452},
        {from:"rollup",to:"report",label:"consolidate",d:"M925 237 L925 320",lx:937,ly:279},
        {from:"backend",to:"ui",label:"application services",d:"M530 270 C530 220 405 220 405 174",lx:463,ly:230,dash:true},
        {from:"backend",to:"engine",label:"workflow support",d:"M632 270 C700 245 655 215 655 174",lx:665,ly:242,dash:true}
      ],
      outcome:"A people-driven task lifecycle with staged review and consolidated management reporting. Your contribution was a standards and quality uplift for the existing engineering team.",
      note:"Business-specific task categories, review ownership, reporting hierarchy and internal workflow configuration are intentionally abstracted."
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
    if (filterStatus) filterStatus.textContent = filter === "all"
      ? `Showing all ${visibleRoles} career milestones`
      : `Showing ${visibleRoles} career milestones for this strength`;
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
    // Copy the public alias explicitly; do not depend on stale or hidden page text.
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PUBLIC_CONTACT_EMAIL);
        showToast("Email address copied.");
      } else {
        showToast(PUBLIC_CONTACT_EMAIL);
      }
    } catch {
      showToast(PUBLIC_CONTACT_EMAIL);
    }
  });

  function projectCard(project, index) {
    const stack = Array.isArray(project.stack) ? project.stack.slice(0, 5) : [];
    const links = [
      ["Live demo ↗", safeHttpsUrl(project.demoUrl)],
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
    const section = document.getElementById("independent-projects");
    const grid = document.getElementById("independent-project-grid");
    if (!section || !grid) return;
    const projects = Array.isArray(window.PORTFOLIO_PROJECTS)
      ? window.PORTFOLIO_PROJECTS.filter(project => project && project.title && project.summary).slice(0, 2)
      : [];
    if (!projects.length) {
      section.hidden = true;
      grid.replaceChildren();
      return;
    }
    grid.innerHTML = projects.map(projectCard).join("");
    section.hidden = false;
  }
  renderIndependentProjects();

  const year = new Date().getFullYear();
  document.querySelectorAll("#current-year, .year-copy").forEach(el => { el.textContent = String(year); });
  applyFilter("all");
})();

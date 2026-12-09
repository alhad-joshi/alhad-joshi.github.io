# Alhad Joshi — Engineering Portfolio

A responsive, static portfolio built with plain HTML, CSS and JavaScript. It is designed for free hosting with GitHub Pages. No build step, framework, backend, database or paid hosting service is required for the portfolio itself.

## What's included

- A career story covering UBS, Credit Suisse, Citibank, Amazon, Oracle and Hewlett-Packard as separate experience chapters.
- Clickable experience cards with overview, architecture and contribution/impact tabs.
- Interactive SVG architecture diagrams with selectable components and a contextual inspector.
- Updated UBS case studies covering custom MCP/Nexus IQ security automation, Java/Spring Boot loan-platform modernisation, and OpenTelemetry/LGTM adoption.
- Updated Credit Suisse case studies covering Front-to-Back integration with Temenos T24 through its Java interface, shared Compliance & Risk services including business-audit-trail-service, and the separate Flowable BPM testing transformation.
- High-level illustrative diagrams for the other roles: Citibank options routing, Amazon catalog ingestion, Oracle enterprise CRM and HP diagnostics.
- A dedicated **Independent Builds** gallery reserved for public AI projects and developer tools.
- A separate `projects.js` catalogue so new projects can be added without editing the main page layout.
- Capability filters covering problem solving, architecture, Java/Spring Boot, messaging, reliability, AI/MCP, quality and leadership. Selecting a capability highlights relevant career chapters; evidence links open the corresponding project.
- Project-specific outcomes, kept with the projects they belong to rather than presented as career-wide metrics.
- A one-page executive CV view with Print / Save as PDF.
- Education, certification and language sections.
- Responsive layouts, keyboard-friendly controls and reduced-motion support.

## Run locally

Open `index.html` in a modern browser. For a local web server, from this directory run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Personalise before publishing

Edit `site-config.js`:

- `email`: currently set to the email address from the supplied CV.
- `linkedinUrl`: currently set to the LinkedIn profile from the supplied CV.
- `githubUrl`: currently points to the GitHub profile associated with the published `alhad-joshi.github.io` address; change it if needed.
- `resumePath`: optional; add a general-purpose PDF résumé under `assets/` and set its relative path, e.g. `assets/alhad-joshi-resume.pdf`.

The phone number and residence-permit details from the CV are intentionally not published. Review the contact links before making the repository public.

## Add future AI projects

Keep the portfolio and each AI application as **separate repositories**. The portfolio is your front door; the project repositories hold the actual applications, documentation, issues and release history. This keeps each project independently deployable and avoids turning the portfolio repository into a monorepo of unrelated apps.

When a project is ready to share, edit `projects.js` and add an entry to `window.PORTFOLIO_PROJECTS`:

```javascript
window.PORTFOLIO_PROJECTS = [
  {
    title: "AI Project Name",
    category: "AI / developer tooling",
    status: "Live",
    summary: "One or two sentences explaining the problem it solves and who it helps.",
    stack: ["Java", "Spring Boot", "MCP"],
    repoUrl: "https://github.com/YOUR-USER/YOUR-REPO",
    demoUrl: "https://YOUR-USER.github.io/YOUR-REPO/",
    architectureUrl: "https://github.com/YOUR-USER/YOUR-REPO#architecture"
  }
];
```

Add another object, separated by a comma, for each additional project. The gallery automatically creates a card with the description, technology tags and available links. Only HTTPS links are rendered. Until projects are public, the page shows two clearly marked reserved spaces rather than pretending unfinished projects are live.

### Recommended structure for each AI project repository

```text
my-ai-project/
├── README.md             # problem, users, features, screenshots, setup
├── docs/
│   ├── architecture.md   # system diagram and important decisions
│   └── security.md       # data handling, limitations and threat notes
├── app/                  # application source
├── .github/workflows/    # CI and deployment automation
└── LICENSE
```

Use GitHub Pages for a static front end or documentation site. If an AI project needs a private API key, model credentials, a database, or server-side processing, do **not** put those secrets in browser JavaScript or GitHub Pages. Host that backend separately on an appropriate service, keep secrets in server-side environment variables, and let the GitHub Pages front end call the secured API. Check the chosen host's free-tier limits before relying on it.

A good public project page should contain: the user problem, a short demo, architecture diagram, key engineering decisions, security/privacy notes, setup steps, and what you personally built.

## Update the live GitHub Pages site

The published address is `https://alhad-joshi.github.io`. Assuming it is using the standard account-level GitHub Pages repository `alhad-joshi.github.io`, update that existing repository rather than creating another personal-site repository.

1. Download and extract the ZIP.
2. Open the extracted `alhad-engineering-portfolio` folder.
3. Upload the **contents inside the folder** — `index.html`, `styles.css`, `script.js`, `projects.js`, `site-config.js`, `assets/`, `README.md` and `.nojekyll` — to the root of the existing `alhad-joshi.github.io` repository.
4. Choose **Commit changes** on the `main` branch.
5. Keep the existing **Settings → Pages** configuration (normally `main` and `/(root)`). GitHub Pages will publish the update to the same URL after the commit.

You do not need to create a new repository or change the public URL. For future updates, upload only the changed files or use Git/GitHub Desktop.

Keep each independent AI application in its own repository. A project repository with Pages enabled can publish at `https://alhad-joshi.github.io/REPOSITORY-NAME/`, while the personal portfolio remains at `https://alhad-joshi.github.io/`.

## Accuracy and confidentiality notes

- The headline is a broad professional positioning statement, not a claimed formal job title. The supplied CV's headline was tailored to the Buffer role; it has not been used as your actual title.
- The career timeline begins in June 2008. The supplied CV states 17+ years, which is the figure used on the website.
- Individual experience role titles and dates follow the supplied CV. Please confirm they match your official employment records before publication.
- All employer-project diagrams are simplified, high-level illustrations based on the CV descriptions. They do not depict actual employer networks, internal endpoints, data models or proprietary implementations.
- Project-level outcomes remain attached to their relevant work: 90% lower manual vulnerability-remediation effort is shown within the UBS MCP/Nexus IQ case study; 0% to 66% class coverage and 44% line coverage within eight months are shown within the Credit Suisse Flowable BPM case study; two teams led is a leadership fact; and the sub-millisecond p99 target belongs to the Citibank options-routing case study. These are not presented as general career-wide performance metrics.
- The site is static. It does not collect form submissions, run analytics or store visitor information.

## Files

- `index.html` — page structure and content
- `styles.css` — visual design and responsive styles
- `script.js` — experience dialogs, interactive SVG diagrams, capability filtering, project-card rendering and executive-view toggle
- `projects.js` — independent project catalogue; edit this as you publish AI projects
- `site-config.js` — contact and résumé link configuration
- `assets/favicon.svg` — favicon
- `.nojekyll` — prevents GitHub Pages Jekyll processing from changing static asset paths

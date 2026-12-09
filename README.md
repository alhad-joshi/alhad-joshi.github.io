# Alhad Joshi — Engineering Portfolio

A responsive, static portfolio built with plain HTML, CSS and JavaScript. It is designed for free hosting with GitHub Pages. No build step, framework, backend, database or paid hosting service is required for the portfolio itself.

## What's included

- A career story covering UBS, Credit Suisse, Citibank, Amazon, Oracle and Hewlett-Packard as separate experience chapters.
- Clickable experience cards with overview, architecture and contribution/impact tabs.
- High-level illustrative architecture diagrams for MCP/Nexus IQ, OpenTelemetry/LGTM, Flowable BPM, audit trails, Temenos T24, options routing, catalog ingestion and early enterprise systems.
- A dedicated **Independent Builds** gallery reserved for public AI projects and developer tools.
- A separate `projects.js` catalogue so new projects can be added without editing the main page layout.
- Capability filters that connect skills to career experience.
- Selected impact metrics, education, certification and language sections.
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
- `githubUrl`: add your GitHub profile URL when ready; leave blank to hide the GitHub link.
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

## Publish this portfolio with GitHub Pages

1. Sign in to GitHub. For the cleanest personal URL, use the account-level repository named exactly `<YOUR-GITHUB-USERNAME>.github.io`. GitHub allows one user site per account; if you already have that repository for another site, reuse it or create `alhad-engineering-portfolio` as a project-site repository instead.
2. On your computer, extract the downloaded portfolio ZIP.
3. Open the extracted `alhad-engineering-portfolio` folder. Select **all the contents inside it** — `index.html`, `styles.css`, `script.js`, `projects.js`, `site-config.js`, `assets/`, `README.md`, and `.nojekyll` — not the outer folder itself.
4. In the new GitHub repository, choose **Add file → Upload files** and drag those contents into the repository root. Commit the upload to the `main` branch.
5. In the repository, open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**. Select branch `main` and folder `/(root)`, then save.
7. GitHub will show the published URL after deployment. The account-level repository publishes at `https://YOUR-GITHUB-USERNAME.github.io/`. A project repository named `alhad-engineering-portfolio` publishes at `https://YOUR-GITHUB-USERNAME.github.io/alhad-engineering-portfolio/`.

To update the site later, edit the relevant file locally, then upload/commit the changed file to the same repository. GitHub Pages republishes after the commit. You can also use Git from the command line or GitHub Desktop instead of the browser uploader.

For the special account-level URL `https://YOUR-GITHUB-USERNAME.github.io/`, the repository must be named exactly `YOUR-GITHUB-USERNAME.github.io`. You can still host each AI project from its own repository; when Pages is enabled for those repositories, each gets a project URL under the same `github.io` domain.

## Accuracy and confidentiality notes

- The headline is a broad professional positioning statement, not a claimed formal job title. The supplied CV's headline was tailored to the Buffer role; it has not been used as your actual title.
- The career timeline begins in June 2008. The supplied CV states 17+ years, which is the figure used on the website.
- Individual experience role titles and dates follow the supplied CV. Please confirm they match your official employment records before publication.
- All employer-project diagrams are simplified, high-level illustrations based on the CV descriptions. They do not depict actual employer networks, internal endpoints, data models or proprietary implementations.
- Impact figures retain their context: 90% lower manual vulnerability-management effort at UBS; test coverage from 0% to 66% on the Credit Suisse Flowable BPM Non-Financial Risk platform; two teams managed; and a sub-millisecond p99 service-level target for the Citibank options-routing infrastructure. Verify the exact wording and substantiation before public use.
- The site is static. It does not collect form submissions, run analytics or store visitor information.

## Files

- `index.html` — page structure and content
- `styles.css` — visual design and responsive styles
- `script.js` — experience dialogs, diagrams, project-card rendering and filters
- `projects.js` — independent project catalogue; edit this as you publish AI projects
- `site-config.js` — contact and résumé link configuration
- `assets/favicon.svg` — favicon
- `.nojekyll` — prevents GitHub Pages Jekyll processing from changing static asset paths

# Alhad JOSHI — Engineering Portfolio (V22)

A static, GitHub Pages portfolio focused on engineering leadership, Java and enterprise platforms, applied AI, integration, and production engineering. The career timeline is the main navigation structure; each relevant role includes a concise system summary and a link to its sanitised interactive architecture diagram.

## V13 updates

- Added the public portfolio URL to the one-page résumé header so exported PDFs link readers back to the live site.
- Made the résumé email address, LinkedIn profile, Microsoft Azure Fundamentals certification reference and DELF B1 reference clickable.
- Added visible link styling for both screen and print/PDF output. The certification links lead to official information pages, not personal credential-verification records.

## V12 updates

- Made the in-page “Jump to” links visibly blue and underlined at rest, with clear hover and keyboard-focus states.
- Reworked the architecture disclosure into a structured callout: a high-level-view label, a concise scope statement and a distinct “Discuss this architecture” email action. The callout stacks cleanly on narrow screens.

## V9 updates

- Added a prominent note to every architecture popup: diagrams are high-level, sanitised illustrations rather than full implementation designs, with an email link for deeper technical discussion.

## V8 updates

- Standardised the visible name to **Alhad JOSHI**.
- Added locations to the UBS project assignment and Credit Suisse experience entries. Citibank and Amazon are identified as Pune, India; Oracle and Hewlett-Packard as India.
- Added a compact one-line page navigation after the competency filters: Career timeline, Engineering highlights, Capabilities and Contact.
- Removed the personal phone number from the public portfolio and one-page résumé. Email and LinkedIn remain the public contact channels.
- Generalised the résumé title and positioning to Java, enterprise platforms and applied AI; removed the growth/product-execution framing from the earlier targeted version.
- Separated the Azure certification from Swiss work authorisation.

## Portfolio structure

1. Career trajectory — seven milestones with role context, outcomes and architecture summaries.
2. Selected engineering highlights — applied AI, Java backend modernisation and observability.
3. Capabilities and credentials — technical matrix, education, certification, work authorisation and languages.
4. Contact — email and LinkedIn.

The Independent Builds section stays hidden while `projects.js` contains no real project entries. It appears automatically once at least one project with a title and summary is added.

## Files

- `index.html` — portfolio and résumé content
- `styles.css` — responsive white / grey / cobalt visual design
- `script.js` — filters, timeline navigation, architecture diagrams and inspectors, tabs and print behaviour
- `projects.js` — optional catalogue for independent projects
- `assets/favicon.svg` — site favicon

## Preview locally

Open `index.html` directly in a browser, or run a local HTTP server from this directory:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000/`. The site has no build step, package manager or runtime backend. Google Fonts are used when online, with system-font fallbacks.

## Add independent projects

Edit `projects.js` and add up to two public project objects to `window.PORTFOLIO_PROJECTS`. Example:

```js
window.PORTFOLIO_PROJECTS = [
  {
    title: "AI Log Investigator",
    category: "AI / developer tooling",
    status: "Live",
    summary: "A concise explanation of the problem and what the project does.",
    stack: ["Java", "Spring Boot", "MCP"],
    demoUrl: "https://example.com"
  }
];
```

Only live-demo and architecture URLs are rendered as project links; repository/source links are intentionally not displayed. Publish only work you own and are comfortable making public; do not include confidential employer information.

## Publish to GitHub Pages

1. Extract the V21 archive.
2. Copy the contents of the `alhad-engineering-portfolio-v22` folder into the root of the existing `alhad-joshi.github.io` repository. Do not add an extra nested folder.
3. Commit and push to the branch configured for GitHub Pages.
4. Keep the Pages source pointed at the repository root.
5. Hard-refresh the deployed site (`Ctrl+F5` on Windows) if the previous version is cached.

The public URL remains `https://alhad-joshi.github.io/`.

## Quality and privacy notes

- Architecture diagrams are sanitised, high-level illustrations rather than internal system designs.
- The public website deliberately omits the personal phone number and GitHub repository/profile links; the résumé retains the clickable portfolio website URL. Provide a phone number directly to recruiters when appropriate.
- The résumé is a general-purpose one-page profile, not tailored to one employer or vacancy. Review the browser print preview before sending it.


## V12 update
- Kept the UBS architecture diagrams, but abstracted employer-specific implementation details: product-specific integrations, exact runtime configuration, internal transport/storage choices, topology and business workflow hierarchy.
- Retained the engineering story: AI-assisted remediation with human control, standardised telemetry, legacy-to-modern migration orchestration, and task workflow / review / reporting.
- Simplified UBS project descriptions and résumé wording to align with the higher-level public diagrams.
- Kept the prior-employer and low-latency examples as separate, clearly scoped portfolio case studies.

## Public disclosure boundary
- UBS diagrams are illustrative capability and system-context views, not replicas of internal architecture.
- The public version intentionally avoids exact UBS runtime settings, internal product topology, configuration, endpoint details and business workflow hierarchy.
- Continue to check applicable employer policies and obtain internal guidance where required; abstraction reduces disclosure but is not a substitute for policy review.


## Git history and personal information

Removing information from the current files does not remove it from earlier Git commits. Before publishing, review both the staged diff and the repository history. `.gitignore` prevents future tracking of files but does not erase information already committed. If personal data or credentials were pushed previously, assess whether history rewriting and GitHub Support follow-up are needed; rotate credentials immediately if any secret was exposed.


## V15 wording update

Clarified the AI remediation impact metric throughout the portfolio and résumé: 90% less manual effort to remediate vulnerable software dependencies. The wording describes the effort reduced, not a reduction in vulnerabilities or elapsed remediation time.


## V21 update

- Clarified ownership of the AI remediation system: the engineer designed and built both the purpose-built dependency-remediation agent and its supporting custom MCP server.
- Updated the interactive system-flow diagram to show the AI agent and MCP server as distinct, custom-built components, including the agent-to-server tool invocation and reusable, stack-aware capabilities.
- Updated the career timeline, engineering highlight, skills matrix and résumé wording for consistency.
- Kept employer-specific integrations, runtime configuration, endpoints and operational details abstracted.


## V22 update

- Added a discreet `v22` portfolio version marker to the main website footer. It is intentionally small and subdued so it does not compete with the content.

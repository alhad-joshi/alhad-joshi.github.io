# Alhad Joshi — Engineering Portfolio (V7)

A rebuilt, static portfolio for GitHub Pages. V7 keeps the Gemini-inspired page structure and makes the career timeline the main home for architecture context, with connected, selectable system diagrams available from each relevant milestone.

## What changed in V7

V7 reduces repetition while keeping all eight interactive architecture popups reachable from their corresponding career entries. It also hides the independent-builds section until there is real project content.

- Simplified the page hierarchy: architecture one-line summaries and popup links now sit inside the relevant career milestones; the separate architecture gallery has been removed to avoid repeating the timeline.
- Added a separate one-page executive résumé view with browser Print / Save as PDF.
- Reorganised the career story into seven milestones across UBS, Credit Suisse, Citibank, Amazon, Oracle and Hewlett-Packard.
- Kept the UBS story balanced: the AI / MCP + Nexus IQ work is prominent, with Java backend modernisation and LGTM / OpenTelemetry adoption shown as distinct engineering contributions.
- Positioned the Flowable coverage result inside the NFRI project rather than as a headline career metric: 0% to 44% line / 66% class coverage within eight months.
- Clarified the Credit Suisse Front-to-Back work: the F2B component synchronised the custom Front system with Temenos T24 using Temenos' Java interface; it does not claim development inside Temenos.
- Separated the Compliance & Risk business audit-trail service from the document-archival microservice: encrypted CID storage/retrieval is shown only in the audit-trail flow; file extraction, PDF conversion and mainframe archival are shown separately.
- Rebuilt all architecture popups as connected SVG system diagrams with system boundaries, directional flows, supporting paths, component selection and detail panels.
- Added separate loan/mortgage migration and archival diagrams; separated business audit trail from document archival.
- Corrected the UBS NFRI assignment framing and showed the task assignment, first review, internal team review and annual management reporting lifecycle.
- Refined the AI/MCP, LGTM, F2B and Citibank routing diagrams using the clarifications from the portfolio discussion. Unknown LBM message types and exchange names remain abstracted.
- Kept architecture diagrams illustrative and sanitised; they do not expose employer source architecture.
- The Independent Builds section stays hidden while the project catalogue is empty. It appears automatically once at least one real project with a title and summary is added to `projects.js`.
- Added responsive layout, keyboard-operable controls, reduced-motion support and print styling.

## Files

- `index.html` — page structure and portfolio / résumé content
- `styles.css` — responsive white / grey / cobalt visual design
- `script.js` — filters, career navigation, SVG architecture diagrams and inspectors, tabs, print and copy-email interaction
- `projects.js` — data for up to two independently built projects
- `assets/favicon.svg` — simple AJ favicon

## Preview locally

Open `index.html` directly in a browser. For a local HTTP preview, run one of:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000` from this folder.

The font is loaded from Google Fonts when online; the page falls back to system sans-serif fonts when offline. The site has no build step, package manager or runtime backend.

## Add independent projects

Edit `projects.js` and add up to two project objects to `window.PORTFOLIO_PROJECTS`:

```js
window.PORTFOLIO_PROJECTS = [
  {
    title: "AI Log Investigator",
    category: "AI / developer tooling",
    status: "Live",
    summary: "A concise explanation of the problem and what the project does.",
    stack: ["Java", "Spring Boot", "MCP"],
    repoUrl: "https://github.com/alhad-joshi/your-repo",
    demoUrl: "https://alhad-joshi.github.io/your-repo/",
    architectureUrl: "https://github.com/alhad-joshi/your-repo#architecture"
  }
];
```

Only HTTPS URLs are rendered as links. Keep the descriptions factual and avoid publishing confidential employer information.

## Publish to GitHub Pages

1. Download and extract the V7 archive.
2. Replace the contents of the existing `alhad-joshi.github.io` repository with the contents of the extracted V7 folder. Do not create an extra nested `alhad-engineering-portfolio-v6` folder in the repository root.
3. Commit and push the changes to the branch configured for GitHub Pages (typically `main`).
4. Keep the repository's Pages setting pointed at the repository root.
5. After deployment, hard-refresh the site (`Ctrl+F5` on Windows) if the previous version is cached.

The public URL remains `https://alhad-joshi.github.io/`.

## Quality and privacy notes

- Architecture diagrams are high-level, sanitised illustrations, not internal designs or security details.
- Career dates and achievements are based on the supplied CV and the clarifications made during the portfolio discussion.
- The one-page résumé is generated by the browser's print engine. Check the print preview before sending it to a recruiter.

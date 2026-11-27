# Graph Report - flesvik-juletre  (2026-11-27)

## Corpus Check
- 24 files · ~388,616 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 95 nodes · 165 edges · 10 communities (8 shown, 2 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e098cfad`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- Community 0
- Community 1
- Community 2
- Community 3
- Community 4
- Carousel.jsx
- Community 8

## God Nodes (most connected - your core abstractions)
1. `useScrollToTop()` - 11 edges
2. `useSeo()` - 11 edges
3. `Button()` - 6 edges
4. `ContactForm()` - 6 edges
5. `Footer()` - 6 edges
6. `Navbar()` - 6 edges
7. `scripts` - 5 edges
8. `App()` - 4 edges
9. `AboutUs()` - 4 edges
10. `NotFound()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `App()` --calls--> `useScrollToTop()`  [EXTRACTED]
  src/App.jsx → src/hooks/useScrollToTop.js
- `App()` --calls--> `useSeo()`  [EXTRACTED]
  src/App.jsx → src/hooks/useSeo.js
- `ContactForm()` --calls--> `sendContactEmail()`  [EXTRACTED]
  src/components/ContactForm/ContactForm.jsx → src/config/emailJsConfig.js
- `ContactForm()` --calls--> `useContactFormValidation()`  [EXTRACTED]
  src/components/ContactForm/ContactForm.jsx → src/hooks/useFormValidation.js
- `ContactForm()` --calls--> `useTreePrice()`  [EXTRACTED]
  src/components/ContactForm/ContactForm.jsx → src/hooks/useTreePrice.js

## Import Cycles
- None detected.

## Communities (10 total, 2 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.11
Nodes (19): @emailjs/browser, @fortawesome/fontawesome-svg-core, @fortawesome/free-brands-svg-icons, @fortawesome/free-solid-svg-icons, @fortawesome/react-fontawesome, dependencies, @emailjs/browser, @fortawesome/fontawesome-svg-core (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.11
Nodes (19): eslint, @eslint/js, eslint-plugin-react-hooks, eslint-plugin-react-refresh, globals, devDependencies, eslint, @eslint/js (+11 more)

### Community 2 - "Community 2"
Cohesion: 0.20
Nodes (11): ContactForm(), EMPTY_FORM, formatHeight(), RADIO_GROUPS, Spinner(), DELIVERY_POSTCODES, sendContactEmail(), useContactFormValidation() (+3 more)

### Community 3 - "Community 3"
Cohesion: 0.20
Nodes (9): name, private, scripts, build, dev, lint, preview, type (+1 more)

### Community 4 - "Community 4"
Cohesion: 0.32
Nodes (11): App(), Button(), Footer(), Navbar(), useScrollToTop(), useSeo(), AboutUs(), NotFound() (+3 more)

## Knowledge Gaps
- **29 isolated node(s):** `name`, `private`, `version`, `type`, `dev` (+24 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **2 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `dependencies` connect `Community 0` to `Community 3`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **Why does `devDependencies` connect `Community 1` to `Community 3`?**
  _High betweenness centrality (0.152) - this node is a cross-community bridge._
- **What connects `name`, `private`, `version` to the rest of the system?**
  _29 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.10526315789473684 - nodes in this community are weakly interconnected._
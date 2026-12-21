# How AI financing loops back

An interactive map of selected AI labs, their investors, and commercial ties. The data is a snapshot as of December 21, 2026, not a live cap table. Each record links to its sources and describes what was disclosed, when, and by whom.

## Run locally

Requires Node.js 22.12 or later.

```sh
npm ci
npm run dev
```

Open the localhost URL printed by Vite. Run `npm run build` to type-check and produce the static site in `dist/`, or `npm run preview` to inspect that build locally. No API keys or accounts are needed to run the app.

## Explore the graph

- **Core network** shows reported ownership snapshots. Switch on Investments or Commercial & other deals to see additional links. Drag to pan, use the zoom controls, and select a node or arrow for notes and sources. The graph has a keyboard-accessible list alternative.
- **More labs** covers selected independent labs, including DeepSeek and Moonshot AI. Dates on ownership edges are part of the data, not an estimate of today's holdings.
- **Company-owned labs** separates in-house work, such as Google DeepMind, from acquisitions, such as SpaceX's xAI and AMD's World Labs. Parent-company market caps are not lab valuations.
- **Investor index** lets you search and group by investor or lab. Historical funding, confirmed investments with undisclosed stakes, and unconfirmed leads have separate labels.

## Check changes

```sh
npm test                      # source, relationship, and layout checks
npx playwright install chromium
npm run test:browser          # desktop and phone-size interaction tests
```

The browser tests start a local dev server. To use an existing Chromium installation, set `CHROMIUM_PATH` to its executable before running the browser tests.

## Project files

`App.tsx` defines the four views. `KnowledgeGraph.tsx`, `CompanyLabs.tsx`, and `InvestorIndex.tsx` implement the interactions. The data and citation keys live in `data.ts`, `network.ts`, `finance.ts`, `smaller.ts`, `audit.ts`, and `expanded.ts`. `ui.tsx` and `style.css` contain the presentation code.

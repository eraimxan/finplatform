# Finmodel

**Онлайн платформа для финансового планирования** — a financial-model builder web app with a Russian-language UI. Build a project's financial model (sales, costs, financing, etc.) and instantly see investment metrics like NPV, IRR, PI, PP and DPP.

This is a **front-end-only** demo: there is no backend, all data is mocked in `src/data/mock.js`. Currency is Kazakhstani tenge (₸).

## Screens

| Route | Screen | Description |
|-------|--------|-------------|
| `/` | **Landing** | Hero, ready-made solution templates, planning features, export formats (.DOCX / .PDF / .XLSX), pricing CTA. |
| `/dashboard` | **Projects** | List of project cards, each showing KPIs (NPV/IRR/PI/PP/DPP), source data and a cash-flow chart. |
| `/builder` | **Model Builder** | 9 model sections in the sidebar. Unlocked sections show input forms; locked sections show a 599 ₸ paywall card. |

Navigation flow: **Landing → Dashboard → Builder → back to Dashboard**.

## Design

An "editorial ledger" identity — warm ivory canvas, soft-shadowed white cards, and a financial-document feel:

- **Spectral** (serif) for headlines
- **Onest** (grotesque) for UI text
- **JetBrains Mono** for all financial figures (tabular numerics)
- Color semantics: blue `#1a56db` for primary actions, green `#16a34a` for positive values & CTAs, red `#dc2626` for negative values

All charts and icons are hand-built inline SVG — zero charting dependencies.

## Tech stack

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [React Router 6](https://reactrouter.com/)

## Getting started

```bash
# install dependencies
npm install

# start the dev server (opens http://localhost:5173)
npm run dev

# production build
npm run build

# preview the production build
npm run preview
```

## Project structure

```
src/
├── App.jsx             # routes: / · /dashboard · /builder
├── main.jsx            # entry + global style imports
├── data/
│   └── mock.js         # projects, templates, export formats, builder sections, formatters
├── pages/
│   ├── Landing.jsx     # screen 1
│   ├── Dashboard.jsx   # screen 2
│   └── Builder.jsx     # screen 3
├── sections/           # builder section forms (Sales, Cost, Summary)
├── components/         # Sidebar, ProjectCard, KpiBlock, CashFlowChart, LockedSection, Icon, Stars
└── styles/             # global, components, landing, dashboard, builder CSS
```

## Notes

- Mock figures use placeholder magnitudes and are not meant to be financially accurate.
- The locked builder sections (Затраты, Активы, Персонал, Финансирование, Отчеты, Графики) demonstrate the paywall; Продажи, Себестоимость and Резюме проекта are interactive.

# Custom Select (React + TypeScript)

A small practice project from my React + TypeScript portfolio. It builds a reusable **dropdown / multi-select** control without a UI library—only React, TypeScript, and CSS modules.

![App preview](./docs/SelectProj.png)

> Add your screenshot at `docs/preview.png` (or change the path above).

## What this project is about

You get two select areas on one page:

- **Multi-select** — pick several options; each choice appears as a removable badge.
- **Single select** — pick one option at a time.

The component supports opening and closing the list, keyboard navigation (arrows, Enter, Space, Escape), mouse selection, clearing the value, and highlighting the active option.

## Tutorial

This follows the course lesson on building a custom select:

**[React TypeScript Course — Custom Select (YouTube)](https://www.youtube.com/watch?v=bAJlYgeovlg&list=PLZlA0Gpn_vH_NT5zPVp18nGe_W9LqBDQK&index=50)**

I used it to practice:

- Typed props and discriminated unions (`single` vs `multiple`)
- `useState`, `useEffect`, and `useRef`
- Controlled components and lifting state in `App.tsx`
- CSS modules for styling

## Tech stack

- React 19
- TypeScript
- Vite

## Run locally

```bash
npm install
npm run dev
```

Other scripts:

- `npm run build` — typecheck and production build
- `npm run preview` — preview the production build
- `npm run lint` — ESLint

## Project structure

| File | Role |
|------|------|
| `src/Select.tsx` | Custom select component |
| `src/select.module.css` | Styles for the dropdown |
| `src/App.tsx` | Demo page with multi and single selects |

## License

Personal learning project — use as reference if helpful.

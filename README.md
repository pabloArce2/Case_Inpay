# Payments Dashboard

React + TypeScript single-page dashboard that visualizes a payments dataset with rich filtering, sorting, and quick health stats. It ships with mock data and a clean UI so you can explore transaction flows immediately.

## Features

- Interactive payments table with pagination, currency-aware formatting, and sortable date/amount columns.
- Sidebar filters for status, amount threshold (greater/less than), and exact date matching.
- Summary cards for completed and failed counts plus total volume across the filtered set.
- 800 ms simulated fetch delay to mimic a network load before rendering the dataset.

## Tech Stack

- React 19, TypeScript, Vite 7.
- Ant Design 6 for table, filters, cards, and statistics components.
- Tailwind CSS 4 (via `@tailwindcss/vite`) with the Urbanist font; `clsx` + `tailwind-merge` helper for class composition.
- `dayjs` for date comparisons; static data in `src/data/payments.json`.

## Project Structure

- `src/App.tsx` – Mounts the full-screen payments experience.
- `src/components/Payments.tsx` – Loads mock data, applies filters, and arranges the layout.
- `src/components/PaymentTable.tsx` – Ant Design table with sorting, pagination, and formatting.
- `src/components/PaymentsSidebar.tsx` – Filter controls and summary statistics.
- `src/data/payments.json` – Sample payments dataset; extend or swap with your own source.
- `src/types/index.ts` – Shared payment types; `src/lib/utils.ts` contains the `cn` class utility.
- `src/assets/index.css` – Global styles, Tailwind setup, and Urbanist font face definitions.

## Getting Started

Prerequisites: Node.js 18+ and npm.

```bash
npm install
npm run dev        # start Vite dev server
npm run lint       # eslint
npm run format     # prettier
npm run build      # type-check + production build to dist/
npm run preview    # preview the production build
```

## How It Works

- On mount, `Payments` simulates an API call, then hydrates state from `payments.json`.
- Filters are combined: selected statuses, amount comparator (greater/less), and exact day match using `dayjs`.
- Table state is fully client-side; tweak columns or page size in `src/components/PaymentTable.tsx`.
- Summary cards recompute off the filtered dataset, keeping the KPIs in sync with user selections.

## Customization

- Replace or augment `src/data/payments.json` with real API data; swap the simulated delay with a real fetch.
- Adjust theme and typography in `src/assets/index.css`; Ant Design theming can be applied via component props or global tokens.
- Add new filters by extending `PaymentFilters` in `PaymentsSidebar.tsx` and updating the `useMemo` filter logic in `Payments.tsx`.

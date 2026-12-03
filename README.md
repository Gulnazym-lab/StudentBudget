# StudentBudget

StudentBudget is a local-only, educational budgeting tool for university students in Kazakhstan. It helps students record income (scholarship, salary, other) and expenses (food, transport, education, housing, entertainment) in KZT, see their current balance, and manage monthly budgets and savings goals.

This version includes Sprints 1–3: transactions, budgets, savings goals, analytics, multilingual interface and local persistence.

## Privacy model

- All data stays in your browser's local storage. Nothing is sent to any server.
- There are no accounts, no backend, no databases, and no financial APIs.
- The app never asks for bank card numbers, banking credentials, passwords, or identity documents.
- **Know the limits:** anyone who uses the same browser can see your data, and clearing browser data deletes it permanently. The app shows this warning on every visit until dismissed.

## Features

- Dashboard with automatic balance and monthly income/expense totals.
- Add, edit, and delete income and expense transactions (amount in whole KZT, date, category or source, optional note).
- Input validation with clear, translated error messages.
- Monthly budget limits per expense category with a month picker, automatic spending totals, remaining/over amounts, and three states: on track, close to the limit (80–100%), and limit exceeded (over 100%). States are shown with an icon and text label, never color alone. Duplicate budgets for the same category and month are rejected.
- Savings goals as independent planning records: create, edit, delete, add money, progress bar and percentage ((saved ÷ target) × 100, bar capped at 100%), optional deadline. Adding money to a goal never changes the balance and never creates a transaction.
- Analytics: income vs. expenses for the last 12 months and expense share by category for a selected month, built from locally stored transactions, each with a legend, KZT formatting, and a switchable accessible data-table alternative. Empty datasets show explanatory text instead of misleading visuals.
- Transaction filtering by type, category or income source, date range, and note search, with a reset button.
- English, Russian, and Kazakh interface with instant switching; the HTML `lang` attribute follows the selection.
- Responsive layout: top navigation on desktop, bottom navigation on mobile.
- Privacy warning banner and financial disclaimer.
- Centralized storage adapter with visible warnings for blocked storage, corrupted data, and quota errors.
- "Delete all data" with typed `DELETE` confirmation.

## Getting started

```bash
npm install
npm run dev
```

The dev server runs at the address Vite prints in the terminal (default `http://localhost:5173`).

Other commands:

```bash
npm run build      # production build
npm run preview    # serve the production build
npm run typecheck  # TypeScript checks
npm run lint       # ESLint
npm test           # both logic suites (downloads pinned tsx runner if needed)
```

## Technology

React 18 + TypeScript, Vite, Tailwind CSS, Lucide React icons. No other runtime dependencies.

## Documentation

- Requirements baseline and Task 02/03 documents live in the project conversations/history.
- `AGENTS.md` describes conventions for anyone (human or AI) modifying this codebase.

## Known limitations

- Savings Goals and Analytics are implemented (Sprint 3): goals with progress tracking, and two charts with table alternatives built without any chart library (plain HTML/CSS).
- Data is device- and browser-bound; switching browsers does not show or delete records from the original browser.
- No export/backup yet (planned as a "could have").
- Russian and Kazakh translations are AI-generated drafts pending native-speaker review.

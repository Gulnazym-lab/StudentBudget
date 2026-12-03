# AGENTS.md — StudentBudget conventions

Guidance for anyone (or any agent) modifying this codebase. Read before writing code.

## Hard rules

1. **Local-only data.** Never add network calls, telemetry, analytics, or any code that transmits user data. No authentication, no backend, no external databases, no financial APIs.
2. **No sensitive data collection.** Never add fields for card numbers, credentials, identity documents, or similar. Never store anything beyond what the user types into transactions, budgets, goals, and settings.
3. **Fictional data only.** Any seed or demonstration data must be clearly fictional. Never invent real personal or financial records.
4. **Sprint scope.** All three sprints (1–3) are implemented. Feature additions beyond the baseline (backup export, recurring transactions, custom categories, dark theme) are out of scope unless the requirements baseline changes.
5. **Preserve requirement IDs.** FR-01…FR-19, NFR-01…NFR-09, AC-01…AC-24 refer to the requirements baseline. Do not rename or repurpose them in code comments or docs.

## Architecture

```
src/
├── types/        Domain types and constants (Transaction, AppData, limits)
├── i18n/         Language dictionaries (en, ru, kk) + useI18n hook
├── storage/      StorageAdapter: the ONLY file that touches localStorage
├── logic/        Pure functions: balance math, validation
├── components/   Reusable UI (Modal, FormField, banners, form, list)
└── screens/      One file per sitemap section
```

- **Storage:** all persistence goes through `src/storage/storageAdapter.ts`. Components must never call `localStorage` directly (the privacy-banner dismissal flag in `NoticeBanner.tsx` is the one allowed exception — it stores no user data).
- **Balance math** lives in `src/logic/balance.ts`; validation in `src/logic/validation.ts`. Keep them pure and framework-free.
- **Savings goals (Sprint 3) must stay independent planning records:** adding money changes only `goal.savedKzt`. Never create transactions from goal actions and never include goals in balance math (`src/logic/balance.ts` must not import from `src/logic/goals.ts`).

## i18n rules

- Every user-facing string goes in all three dictionaries (`en.ts`, `ru.ts`, `kk.ts`) with the same key. No hard-coded strings in components — use `t('key')`.
- When adding a key, add it to **all three files in the same change**. `TranslationKey` is derived from `en.ts`; ru/kk are type-checked against it.
- The HTML `lang` attribute is set by `setDocumentLanguage` (called from `App`); do not set `document.documentElement.lang` anywhere else.
- Russian and Kazakh texts are AI-generated drafts; flag any change for native-speaker review in the PR description.

## Accessibility rules

- Every interactive element is reachable by keyboard with a visible focus outline (global `:focus-visible` style handles the outline).
- Modals trap focus, close on Escape, and return focus to the trigger — reuse `Modal`, don't build new dialogs.
- Form errors: `role="alert"`, `aria-invalid`, and `aria-describedby` linking to the error text — reuse `FormField`.
- Icon-only buttons need an `aria-label`. Contrast must be ≥ 4.5:1.

- **Validation rules**
- Amounts (transactions and budget limits): positive integers only, 1–100,000,000 KZT. Reject 0, negatives, decimals, blanks (FR-06/FR-18). Parse with `parseAmountInput` — never `parseFloat`.
- Budgets: one per category per month; `validateBudgetInput` enforces this and returns a duplicate error otherwise (FR-08).
- Notes ≤ 200 chars, rendered as text (React escapes by default — never use `dangerouslySetInnerHTML`).

## Budget status rules

`budgetStatus` in `src/logic/budget.ts` uses integer math to avoid float rounding: warning when `spent * 5 >= limit * 4` (80%, inclusive) and `spent <= limit`; over when `spent > limit`. Do not replace it with percentage floats — 79/80/100/101 boundary tests depend on exact integer comparisons (FR-09, AC-06).

## Storage error handling

`StorageAdapter` returns typed errors: `unavailable`, `quota`, `corrupted`, `unknown`. The app shows a visible banner for each; corrupted data offers an explicit "Start fresh" button (never auto-delete). Keep it that way.

## Checks before finishing

```bash
npx tsx scripts/verify-sprint2.ts && npx tsx scripts/verify-sprint3.ts
npm run typecheck && npm run lint && npm run build
```

All five must pass (71 logic checks total). Then manually verify: add/edit/delete a transaction, budget, and goal; add money to a goal and confirm the balance is unchanged; reload to confirm persistence; switch all three languages (check the `lang` attribute); check the layout at 320 px and 1920 px.

/* Logic verification for Sprint 2 (FR-08, FR-09, FR-14, FR-18).
   Run with: npx tsx scripts/verify-sprint2.ts
   (tsx is used once here for verification; it is not added as a dependency. */
import { budgetPercent, budgetStatus, spentForCategoryInMonth, hasBudgetFor } from '../src/logic/budget';
import { validateBudgetInput, validateTransaction } from '../src/logic/validation';
import { EMPTY_FILTERS, filterTransactions } from '../src/logic/filter';
import type { Transaction } from '../src/types';

let failures = 0;
function check(name: string, actual: unknown, expected: unknown) {
  const pass = JSON.stringify(actual) === JSON.stringify(expected);
  if (!pass) {
    failures += 1;
    console.log(`FAIL ${name}: expected ${JSON.stringify(expected)}, got ${JSON.stringify(actual)}`);
  } else {
    console.log(`ok   ${name}`);
  }
}

// --- FR-09 boundary tests: 79%, 80%, 100%, 101% (integer math, limit 10000)
check('79% of 10000 is ok', budgetStatus(7900, 10000), 'ok');
check('80% of 10000 is warning', budgetStatus(8000, 10000), 'warning');
check('100% of 10000 is warning', budgetStatus(10000, 10000), 'warning');
check('101% of 10000 is over', budgetStatus(10100, 10000), 'over');
check('0% is ok', budgetStatus(0, 10000), 'ok');

// Rounding edge: limit 3, spent 2 => 66.7% ok; limit 10, spent 8 => 80% warning
check('limit 3 spent 2 is ok', budgetStatus(2, 3), 'ok');
check('limit 5 spent 4 is warning', budgetStatus(4, 5), 'warning');
check('percent rounds correctly', budgetPercent(8000, 10000), 80);
check('percent 101 rounds', budgetPercent(10100, 10000), 101);

// --- FR-08: spending calculation
const txs: Transaction[] = [
  { id: '1', type: 'expense', amount: 3000, date: '2026-11-05', category: 'food', source: null, note: 'a' },
  { id: '2', type: 'expense', amount: 2000, date: '2026-11-20', category: 'food', source: null, note: 'b' },
  { id: '3', type: 'expense', amount: 5000, date: '2026-10-15', category: 'food', source: null, note: 'c' }, // other month
  { id: '4', type: 'expense', amount: 4000, date: '2026-11-10', category: 'transport', source: null, note: 'd' }, // other category
  { id: '5', type: 'income', amount: 90000, date: '2026-11-01', category: null, source: 'scholarship', note: 'e' }, // income
];
check('spentForCategoryInMonth sums matching month+category only', spentForCategoryInMonth(txs, '2026-11', 'food'), 5000);

// --- FR-18: budget limit validation (positive whole KZT, max 100,000,000, duplicates)
check('limit 0 rejected', validateBudgetInput('food', '0', '2026-11', []).map((e) => e.field), ['limit']);
check('limit -5000 rejected', validateBudgetInput('food', '-5000', '2026-11', []).map((e) => e.field), ['limit']);
check('limit 10000.25 rejected', validateBudgetInput('food', '10000.25', '2026-11', []).map((e) => e.field), ['limit']);
check('limit blank rejected', validateBudgetInput('food', '', '2026-11', []).map((e) => e.field), ['limit']);
check('limit 200000000 rejected', validateBudgetInput('food', '200000000', '2026-11', []).map((e) => e.field), ['limit']);
check('limit 50000 accepted', validateBudgetInput('food', '50000', '2026-11', []), []);
check('missing category rejected', validateBudgetInput('', '50000', '2026-11', []).map((e) => e.field), ['category']);
const existing = [{ id: 'b1', category: 'food' as const, month: '2026-11', limitKzt: 10000 }];
check('duplicate budget rejected', validateBudgetInput('food', '20000', '2026-11', existing).map((e) => e.messageKey), ['budget.errorDuplicate']);
check('duplicate allowed in other month', validateBudgetInput('food', '20000', '2026-12', existing), []);
check('duplicate allowed when editing same budget', validateBudgetInput('food', '20000', '2026-11', existing, 'b1'), []);
check('other category same month accepted', validateBudgetInput('transport', '20000', '2026-11', existing), []);

// --- FR-06/FR-18: transaction validation still rejects invalid amounts separately
check('tx amount 0 rejected', validateTransaction({ type: 'expense', amountRaw: '0', date: '2026-11-05', category: 'food', source: null, note: '' }).length > 0, true);
check('tx amount -500 rejected', validateTransaction({ type: 'expense', amountRaw: '-500', date: '2026-11-05', category: 'food', source: null, note: '' }).length > 0, true);
check('tx amount 2500.50 rejected', validateTransaction({ type: 'expense', amountRaw: '2500.50', date: '2026-11-05', category: 'food', source: null, note: '' }).length > 0, true);
check('tx amount blank rejected', validateTransaction({ type: 'expense', amountRaw: '', date: '2026-11-05', category: 'food', source: null, note: '' }).length > 0, true);
check('tx amount 200000000 rejected', validateTransaction({ type: 'expense', amountRaw: '200000000', date: '2026-11-05', category: 'food', source: null, note: '' }).length > 0, true);
check('tx amount 25000 accepted', validateTransaction({ type: 'expense', amountRaw: '25000', date: '2026-11-05', category: 'food', source: null, note: '' }), []);

// --- FR-14: filtering
const ftxs: Transaction[] = [
  { id: '1', type: 'expense', amount: 1500, date: '2026-11-12', category: 'food', source: null, note: 'Cafeteria lunch' },
  { id: '2', type: 'income', amount: 100000, date: '2026-11-10', category: null, source: 'scholarship', note: 'November stipend' },
  { id: '3', type: 'expense', amount: 6000, date: '2026-10-08', category: 'transport', source: null, note: 'Bus pass' },
  { id: '4', type: 'expense', amount: 2500, date: '2026-12-01', category: 'food', source: null, note: 'Groceries' },
];
check('no filters returns all', filterTransactions(ftxs, EMPTY_FILTERS).length, 4);
check('type filter income', filterTransactions(ftxs, { ...EMPTY_FILTERS, type: 'income' }).map((t) => t.id), ['2']);
check('category filter food', filterTransactions(ftxs, { ...EMPTY_FILTERS, category: 'food' }).map((t) => t.id), ['1', '4']);
check('income-source filter works', filterTransactions(ftxs, { ...EMPTY_FILTERS, category: 'scholarship' }).map((t) => t.id), ['2']);
check('date range filter', filterTransactions(ftxs, { ...EMPTY_FILTERS, from: '2026-11-01', to: '2026-11-30' }).map((t) => t.id), ['1', '2']);
check('note search case-insensitive', filterTransactions(ftxs, { ...EMPTY_FILTERS, search: 'LUNCH' }).map((t) => t.id), ['1']);
check('combined filters', filterTransactions(ftxs, { ...EMPTY_FILTERS, type: 'expense', category: 'food', from: '2026-11-01', to: '2026-11-30' }).map((t) => t.id), ['1']);
check('open-ended from filter includes later matching', filterTransactions(ftxs, { ...EMPTY_FILTERS, type: 'expense', category: 'food', from: '2026-11-01' }).map((t) => t.id), ['1', '4']);

// --- Duplicate helper
check('hasBudgetFor detects duplicate', hasBudgetFor([{ id: 'b1', category: 'food', month: '2026-11', limitKzt: 1 }], '2026-11', 'food'), true);
check('hasBudgetFor excludes self when editing', hasBudgetFor([{ id: 'b1', category: 'food', month: '2026-11', limitKzt: 1 }], '2026-11', 'food', 'b1'), false);

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

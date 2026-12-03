/* Logic verification for Sprint 3 (FR-10, FR-11, FR-12, FR-13) and delete-all.
   Run with: npx tsx scripts/verify-sprint3.ts */
import { addMoneyToGoal, goalBarPercent, goalProgressPercent, goalRemaining, isGoalComplete } from '../src/logic/goals';
import { validateGoalInput } from '../src/logic/validation';
import { expensesByCategory, incomeExpensesByMonth } from '../src/logic/analytics';
import { createEmptyData, type SavingsGoal, type Transaction } from '../src/types';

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

const goal = (partial: Partial<SavingsGoal>): SavingsGoal => ({
  id: 'g1',
  name: 'Laptop',
  targetKzt: 200000,
  savedKzt: 0,
  deadline: null,
  ...partial,
});

// --- FR-11: progress = saved / target * 100
check('progress 50000/200000 = 25%', goalProgressPercent(goal({ savedKzt: 50000 })), 25);
check('progress 100000/200000 = 50%', goalProgressPercent(goal({ savedKzt: 100000 })), 50);
check('progress 200000/200000 = 100%', goalProgressPercent(goal({ savedKzt: 200000 })), 100);
check('progress 250000/200000 = 125%', goalProgressPercent(goal({ savedKzt: 250000 })), 125);
check('bar capped at 100%', goalBarPercent(goal({ savedKzt: 250000 })), 100);
check('bar 25% not capped', goalBarPercent(goal({ savedKzt: 50000 })), 25);
check('progress 0 target guard', goalProgressPercent(goal({ targetKzt: 200000, savedKzt: 0 })), 0);

// --- Goal helpers
check('remaining positive', goalRemaining(goal({ savedKzt: 50000 })), 150000);
check('remaining zero when complete', goalRemaining(goal({ savedKzt: 200000 })), 0);
check('remaining zero when over', goalRemaining(goal({ savedKzt: 250000 })), 0);
check('complete at target', isGoalComplete(goal({ savedKzt: 200000 })), true);
check('not complete below target', isGoalComplete(goal({ savedKzt: 199999 })), false);

// --- FR-10: addMoney touches only the goal
const before = goal({ savedKzt: 50000 });
const after = addMoneyToGoal(before, 50000);
check('addMoney updates saved', after.savedKzt, 100000);
check('addMoney keeps target', after.targetKzt, 200000);
check('addMoney does not mutate original', before.savedKzt, 50000);

// --- Goal validation (positive whole KZT, name 1..50, valid deadline)
check('goal valid input passes', validateGoalInput({ name: 'Laptop', targetRaw: '200000', savedRaw: '50000', deadline: '2027-06-01' }), []);
check('goal blank name rejected', validateGoalInput({ name: '', targetRaw: '200000', savedRaw: '', deadline: '' }).map((e) => e.field), ['name']);
check('goal 51-char name rejected', validateGoalInput({ name: 'x'.repeat(51), targetRaw: '200000', savedRaw: '', deadline: '' }).map((e) => e.field), ['name']);
check('goal target 0 rejected', validateGoalInput({ name: 'L', targetRaw: '0', savedRaw: '', deadline: '' }).map((e) => e.field), ['target']);
check('goal target -1000 rejected', validateGoalInput({ name: 'L', targetRaw: '-1000', savedRaw: '', deadline: '' }).map((e) => e.field), ['target']);
check('goal target 5000.75 rejected', validateGoalInput({ name: 'L', targetRaw: '5000.75', savedRaw: '', deadline: '' }).map((e) => e.field), ['target']);
check('goal target blank rejected', validateGoalInput({ name: 'L', targetRaw: '', savedRaw: '', deadline: '' }).map((e) => e.field), ['target']);
check('goal target 200000000 rejected', validateGoalInput({ name: 'L', targetRaw: '200000000', savedRaw: '', deadline: '' }).map((e) => e.field), ['target']);
check('goal saved -5 rejected', validateGoalInput({ name: 'L', targetRaw: '1000', savedRaw: '-5', deadline: '' }).map((e) => e.field), ['saved']);
check('goal saved 2.5 rejected', validateGoalInput({ name: 'L', targetRaw: '1000', savedRaw: '2.5', deadline: '' }).map((e) => e.field), ['saved']);
check('goal saved blank allowed', validateGoalInput({ name: 'L', targetRaw: '1000', savedRaw: '', deadline: '' }), []);
check('goal bad deadline rejected', validateGoalInput({ name: 'L', targetRaw: '1000', savedRaw: '', deadline: 'June 1st' }).map((e) => e.field), ['deadline']);

// --- FR-12: monthly series, last 12 months, zeros included
const txs: Transaction[] = [
  { id: '1', type: 'income', amount: 100000, date: '2026-11-01', category: null, source: 'scholarship', note: '' },
  { id: '2', type: 'expense', amount: 40000, date: '2026-11-15', category: 'food', source: null, note: '' },
  { id: '3', type: 'expense', amount: 6000, date: '2026-12-01', category: 'transport', source: null, note: '' },
  { id: '4', type: 'income', amount: 5000, date: '2025-01-01', category: null, source: 'other', note: '' }, // >12 months back
];
const points = incomeExpensesByMonth(txs, new Date(2026, 11, 15)); // Dec 2026
check('12 months returned', points.length, 12);
check('oldest month is January 2026', points[0].month, '2026-01');
check('newest month is December 2026', points[11].month, '2026-12');
check('Nov income 100000', points.find((p) => p.month === '2026-11')?.income, 100000);
check('Nov expenses 40000', points.find((p) => p.month === '2026-11')?.expenses, 40000);
check('Dec expenses 6000', points.find((p) => p.month === '2026-12')?.expenses, 6000);
check('Jan 2026 excluded (outside window)', points.find((p) => p.month === '2025-01'), undefined);
check('gap months are zero', points.find((p) => p.month === '2026-06'), { month: '2026-06', income: 0, expenses: 0 });
check('empty transactions give zero series', incomeExpensesByMonth([], new Date(2026, 11, 15)).every((p) => p.income === 0 && p.expenses === 0), true);

// --- FR-13: category slices for a month
check('category slices Nov', expensesByCategory(txs, '2026-11').map((s) => s.category), ['food']);
check('category slices Dec', expensesByCategory(txs, '2026-12').map((s) => s.category), ['transport']);
check('category slice amount', expensesByCategory(txs, '2026-11')[0].amount, 40000);
check('category slices empty month', expensesByCategory(txs, '2026-05'), []);
check('income excluded from slices', expensesByCategory([{ id: '9', type: 'income', amount: 1000, date: '2026-11-02', category: null, source: 'salary', note: '' }], '2026-11'), []);

// --- Delete-all: clearing data resets to empty state
const cleared = createEmptyData();
check('delete-all clears transactions', cleared.transactions, []);
check('delete-all clears budgets', cleared.budgets, []);
check('delete-all clears goals', cleared.goals, []);

console.log(failures === 0 ? '\nALL CHECKS PASSED' : `\n${failures} CHECK(S) FAILED`);
process.exit(failures === 0 ? 0 : 1);

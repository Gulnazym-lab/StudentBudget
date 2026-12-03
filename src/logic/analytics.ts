import { CATEGORIES, type Category, type Transaction } from '../types';

export interface MonthPoint {
  month: string; // YYYY-MM
  income: number;
  expenses: number;
}

export interface CategorySlice {
  category: Category;
  amount: number;
}

function monthLabelKey(month: string): string {
  return month;
}

function shiftMonth(base: Date, offset: number): Date {
  return new Date(base.getFullYear(), base.getMonth() + offset, 1);
}

export function monthKeyOf(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

// FR-12: last 12 months including the current one, oldest first.
// Months with no transactions still appear with zero values so the chart
// shows a real timeline rather than skipping gaps.
export function incomeExpensesByMonth(transactions: Transaction[], now: Date): MonthPoint[] {
  const points: MonthPoint[] = [];
  for (let offset = -11; offset <= 0; offset += 1) {
    const d = shiftMonth(now, offset);
    points.push({ month: monthKeyOf(d), income: 0, expenses: 0 });
  }
  const index = new Map(points.map((p) => [p.month, p]));
  for (const t of transactions) {
    const key = monthKeyOf(new Date(`${t.date}T00:00:00`));
    const point = index.get(key);
    if (!point) continue;
    if (t.type === 'income') point.income += t.amount;
    else point.expenses += t.amount;
  }
  return points;
}

// FR-13: expense share per category for one month.
export function expensesByCategory(transactions: Transaction[], month: string): CategorySlice[] {
  const totals = new Map<Category, number>();
  for (const t of transactions) {
    if (t.type !== 'expense' || t.category === null) continue;
    if (t.date.slice(0, 7) !== month) continue;
    totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
  }
  return CATEGORIES.map((category) => ({
    category,
    amount: totals.get(category) ?? 0,
  })).filter((slice) => slice.amount > 0);
}

export function analyticsHasData(points: MonthPoint[], slices: CategorySlice[]): boolean {
  const monthlyHasAny = points.some((p) => p.income > 0 || p.expenses > 0);
  return monthlyHasAny || slices.length > 0;
}

export { monthLabelKey };

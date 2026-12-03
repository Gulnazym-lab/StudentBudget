import type { Budget, Category, Transaction } from '../types';

export type BudgetStatus = 'ok' | 'warning' | 'over';

export function spentForCategoryInMonth(
  transactions: Transaction[],
  month: string,
  category: Category
): number {
  return transactions
    .filter(
      (t) => t.type === 'expense' && t.category === category && t.date.slice(0, 7) === month
    )
    .reduce((sum, t) => sum + t.amount, 0);
}

// FR-09: warning from 80% of the limit (inclusive) up to and including 100%,
// over-limit strictly above 100%. Integer math avoids float rounding at boundaries.
export function budgetStatus(spent: number, limit: number): BudgetStatus {
  if (spent > limit) return 'over';
  if (spent * 5 >= limit * 4) return 'warning';
  return 'ok';
}

export function budgetPercent(spent: number, limit: number): number {
  if (limit <= 0) return 0;
  return Math.round((spent / limit) * 100);
}

export function budgetsForMonth(budgets: Budget[], month: string): Budget[] {
  return budgets.filter((b) => b.month === month);
}

export function hasBudgetFor(budgets: Budget[], month: string, category: Category, exceptId?: string): boolean {
  return budgets.some((b) => b.month === month && b.category === category && b.id !== exceptId);
}

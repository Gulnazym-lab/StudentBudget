import type { SavingsGoal } from '../types';

// FR-11: progress = (saved ÷ target) × 100.
export function goalProgressPercent(goal: SavingsGoal): number {
  if (goal.targetKzt <= 0) return 0;
  return Math.round((goal.savedKzt / goal.targetKzt) * 100);
}

// Visual bar never exceeds 100% even when savedKzt exceeds the target.
export function goalBarPercent(goal: SavingsGoal): number {
  return Math.min(goalProgressPercent(goal), 100);
}

export function goalRemaining(goal: SavingsGoal): number {
  return Math.max(goal.targetKzt - goal.savedKzt, 0);
}

export function isGoalComplete(goal: SavingsGoal): boolean {
  return goal.savedKzt >= goal.targetKzt;
}

// addMoney returns a new goal; amount must be a positive integer (validated upstream).
// FR-10: this touches ONLY the goal — never transactions, never the balance.
export function addMoneyToGoal(goal: SavingsGoal, amount: number): SavingsGoal {
  return { ...goal, savedKzt: goal.savedKzt + amount };
}

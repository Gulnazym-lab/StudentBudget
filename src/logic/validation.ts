import type { TranslationKey } from '../i18n';
import {
  INCOME_SOURCES,
  CATEGORIES,
  MAX_AMOUNT,
  MAX_NOTE_LENGTH,
  type Budget,
  type Transaction,
} from '../types';

export interface FieldError {
  field: 'amount' | 'date' | 'category' | 'source' | 'note';
  messageKey: TranslationKey;
}

export interface BudgetFieldError {
  field: 'category' | 'limit';
  messageKey: TranslationKey;
}

export interface GoalFieldError {
  field: 'name' | 'target' | 'saved' | 'deadline';
  messageKey: TranslationKey;
}

// Amount validation works on the raw string the user typed, so each problem gets
// its own message: blank -> required, '-500' -> positive, '2500.50' -> integer,
// '200000000' -> too large (AC-02).
export function validateTransaction(input: {
  type: Transaction['type'];
  amountRaw: string;
  date: string;
  category: Transaction['category'];
  source: Transaction['source'];
  note: string;
}): FieldError[] {
  const errors: FieldError[] = [];

  const trimmed = input.amountRaw.trim().replace(/\s/g, '');
  const amount = Number(trimmed);
  if (trimmed === '') {
    errors.push({ field: 'amount', messageKey: 'form.errorAmountRequired' });
  } else if (!Number.isFinite(amount)) {
    errors.push({ field: 'amount', messageKey: 'form.errorAmountInteger' });
  } else if (amount < 0) {
    errors.push({ field: 'amount', messageKey: 'form.errorAmountPositive' });
  } else if (!Number.isInteger(amount)) {
    errors.push({ field: 'amount', messageKey: 'form.errorAmountInteger' });
  } else if (amount === 0) {
    errors.push({ field: 'amount', messageKey: 'form.errorAmountPositive' });
  } else if (amount > MAX_AMOUNT) {
    errors.push({ field: 'amount', messageKey: 'form.errorAmountTooLarge' });
  }

  if (!input.date) {
    errors.push({ field: 'date', messageKey: 'form.errorDateRequired' });
  }

  if (input.type === 'expense' && !input.category) {
    errors.push({ field: 'category', messageKey: 'form.errorCategoryRequired' });
  }
  if (input.category !== null && !CATEGORIES.includes(input.category)) {
    input.category = null;
  }

  if (input.type === 'income' && !input.source) {
    errors.push({ field: 'source', messageKey: 'form.errorSourceRequired' });
  }
  if (input.source !== null && !INCOME_SOURCES.includes(input.source)) {
    input.source = null;
  }

  if (input.note.length > MAX_NOTE_LENGTH) {
    errors.push({ field: 'note', messageKey: 'form.errorNoteTooLong' });
  }

  return errors;
}

// FR-18: budget limits must be positive whole KZT amounts up to 100,000,000,
// validated separately from transaction amounts. Duplicate budgets for the same
// category and month are rejected (FR-08).
export function validateBudgetInput(
  category: string,
  limitRaw: string,
  month: string,
  existing: Budget[],
  editingId?: string
): BudgetFieldError[] {
  const errors: BudgetFieldError[] = [];

  if (category === '') {
    errors.push({ field: 'category', messageKey: 'budget.errorCategoryRequired' });
  }

  const trimmed = limitRaw.trim().replace(/\s/g, '');
  const limit = Number(trimmed);
  if (trimmed === '') {
    errors.push({ field: 'limit', messageKey: 'budget.errorLimitRequired' });
  } else if (!Number.isFinite(limit)) {
    errors.push({ field: 'limit', messageKey: 'budget.errorLimitInteger' });
  } else if (limit < 0) {
    errors.push({ field: 'limit', messageKey: 'budget.errorLimitPositive' });
  } else if (!Number.isInteger(limit)) {
    errors.push({ field: 'limit', messageKey: 'budget.errorLimitInteger' });
  } else if (limit === 0) {
    errors.push({ field: 'limit', messageKey: 'budget.errorLimitPositive' });
  } else if (limit > MAX_AMOUNT) {
    errors.push({ field: 'limit', messageKey: 'budget.errorLimitTooLarge' });
  }

  if (
    category !== '' &&
    trimmed !== '' &&
    Number.isInteger(limit) &&
    limit > 0 &&
    existing.some(
      (b) => b.month === month && b.category === category && b.id !== editingId
    )
  ) {
    errors.push({ field: 'category', messageKey: 'budget.errorDuplicate' });
  }

  return errors;
}

export function parseAmountInput(raw: string): number | null {
  const trimmed = raw.trim().replace(/\s/g, '');
  if (trimmed === '' || !/^\d+$/.test(trimmed)) return null;
  const value = Number(trimmed);
  return Number.isSafeInteger(value) ? value : null;
}

// FR-10/FR-18: goal names 1–50 chars, target a positive whole KZT amount up to
// 100,000,000, optional saved amount a non-negative whole number, optional
// deadline a valid date. Validated separately from budgets and transactions.
export function validateGoalInput(input: {
  name: string;
  targetRaw: string;
  savedRaw: string;
  deadline: string;
}): GoalFieldError[] {
  const errors: GoalFieldError[] = [];

  const name = input.name.trim();
  if (name === '') {
    errors.push({ field: 'name', messageKey: 'goals.errorNameRequired' });
  } else if (name.length > 50) {
    errors.push({ field: 'name', messageKey: 'goals.errorNameTooLong' });
  }

  const targetTrimmed = input.targetRaw.trim().replace(/\s/g, '');
  const target = Number(targetTrimmed);
  if (targetTrimmed === '') {
    errors.push({ field: 'target', messageKey: 'goals.errorTargetRequired' });
  } else if (!Number.isFinite(target)) {
    errors.push({ field: 'target', messageKey: 'goals.errorTargetInteger' });
  } else if (target < 0) {
    errors.push({ field: 'target', messageKey: 'goals.errorTargetPositive' });
  } else if (!Number.isInteger(target)) {
    errors.push({ field: 'target', messageKey: 'goals.errorTargetInteger' });
  } else if (target === 0) {
    errors.push({ field: 'target', messageKey: 'goals.errorTargetPositive' });
  } else if (target > MAX_AMOUNT) {
    errors.push({ field: 'target', messageKey: 'goals.errorTargetTooLarge' });
  }

  if (input.savedRaw.trim() !== '') {
    const savedTrimmed = input.savedRaw.trim().replace(/\s/g, '');
    const saved = Number(savedTrimmed);
    if (!Number.isFinite(saved) || !Number.isInteger(saved) || saved < 0) {
      errors.push({ field: 'saved', messageKey: 'goals.errorSavedInvalid' });
    } else if (saved > MAX_AMOUNT) {
      errors.push({ field: 'saved', messageKey: 'goals.errorSavedTooLarge' });
    }
  }

  if (input.deadline !== '' && !/^\d{4}-\d{2}-\d{2}$/.test(input.deadline)) {
    errors.push({ field: 'deadline', messageKey: 'goals.errorDeadlineInvalid' });
  }

  return errors;
}

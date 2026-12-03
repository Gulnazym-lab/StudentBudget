export type Language = 'en' | 'ru' | 'kk';

export type TransactionType = 'income' | 'expense';

export type Category = 'food' | 'transport' | 'education' | 'housing' | 'entertainment';

export type IncomeSource = 'scholarship' | 'salary' | 'other';

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  date: string; // YYYY-MM-DD
  category: Category | null; // set for expenses
  source: IncomeSource | null; // set for income
  note: string;
}

export interface Budget {
  id: string;
  category: Category;
  month: string; // YYYY-MM
  limitKzt: number;
}

export interface SavingsGoal {
  id: string;
  name: string; // 1..50 chars
  targetKzt: number;
  savedKzt: number; // 0..targetKzt*10
  deadline: string | null; // YYYY-MM-DD or null
}

export interface UserSettings {
  language: Language;
}

export interface AppData {
  schemaVersion: number;
  transactions: Transaction[];
  budgets: Budget[];
  goals: SavingsGoal[];
  settings: UserSettings;
}

export const MAX_AMOUNT = 100_000_000;
export const MAX_NOTE_LENGTH = 200;

export const CATEGORIES: Category[] = [
  'food',
  'transport',
  'education',
  'housing',
  'entertainment',
];

export const INCOME_SOURCES: IncomeSource[] = ['scholarship', 'salary', 'other'];

export function createEmptyData(): AppData {
  return {
    schemaVersion: 1,
    transactions: [],
    budgets: [],
    goals: [],
    settings: { language: 'en' },
  };
}

export function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

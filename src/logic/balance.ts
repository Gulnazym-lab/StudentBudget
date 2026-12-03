import type { AppData, Transaction } from '../types';

export function calculateBalance(transactions: Transaction[]): number {
  return transactions.reduce((sum, t) => {
    return t.type === 'income' ? sum + t.amount : sum - t.amount;
  }, 0);
}

export function monthKey(isoDate: string): string {
  return isoDate.slice(0, 7); // YYYY-MM
}

export function currentMonthKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  return `${y}-${m}`;
}

export function sumForMonth(
  transactions: Transaction[],
  month: string,
  type: Transaction['type']
): number {
  return transactions
    .filter((t) => t.type === type && monthKey(t.date) === month)
    .reduce((sum, t) => sum + t.amount, 0);
}

export function totals(transactions: Transaction[]) {
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  return { income, expenses, balance: income - expenses };
}

export function sortByDateDesc(transactions: Transaction[]): Transaction[] {
  return [...transactions].sort((a, b) => {
    if (a.date !== b.date) return a.date < b.date ? 1 : -1;
    return a.id < b.id ? 1 : -1;
  });
}

export function formatKzt(amount: number, language: string): string {
  const locale = language === 'ru' ? 'ru-RU' : language === 'kk' ? 'kk-KZ' : 'en-US';
  try {
    return `${new Intl.NumberFormat(locale).format(amount)} ₸`;
  } catch {
    return `${amount.toLocaleString('en-US')} ₸`;
  }
}

const KK_MONTHS = ['қаңтар', 'ақпан', 'наурыз', 'сәуір', 'мамыр', 'маусым', 'шілде', 'тамыз', 'қыркүйек', 'қазан', 'қараша', 'желтоқсан'];

export function formatMonth(key: string, language: string, style: 'short' | 'long' = 'long'): string {
  const [year, month] = key.split('-').map(Number);
  if (!year || month < 1 || month > 12 || !month) return key;
  if (language === 'kk') return `${year} ж. ${KK_MONTHS[month - 1]}`;
  return new Date(year, month - 1, 1).toLocaleDateString(language === 'ru' ? 'ru-RU' : 'en-US', { month: style, year: 'numeric' });
}

export function formatDate(isoDate: string, language: string): string {
  if (language === 'kk') {
    const [year, month, day] = isoDate.split('-').map(Number);
    if (!year || !day || !month || month > 12 || month < 1) return isoDate;
    return `${year} жылғы ${day} ${KK_MONTHS[month - 1]}`;
  }
  const locale = language === 'ru' ? 'ru-RU' : 'en-US';
  try {
    return new Date(`${isoDate}T00:00:00`).toLocaleDateString(locale, {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return isoDate;
  }
}

export function appSummary(data: AppData) {
  const all = totals(data.transactions);
  const month = currentMonthKey();
  return {
    ...all,
    monthIncome: sumForMonth(data.transactions, month, 'income'),
    monthExpenses: sumForMonth(data.transactions, month, 'expense'),
    recent: sortByDateDesc(data.transactions).slice(0, 5),
  };
}

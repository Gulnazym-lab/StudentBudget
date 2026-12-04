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

export function formatDate(isoDate: string, language: string): string {
  // Manual month names instead of Intl: some browsers render the Kazakh
  // (kk-KZ) month via numeric placeholders like "2027 M01 10". Custom
  // formatting gives correct, consistent output in every browser.
  const months: Record<string, string[]> = {
    en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    ru: ['янв.', 'февр.', 'мар.', 'апр.', 'мая', 'июн.', 'июл.', 'авг.', 'сент.', 'окт.', 'нояб.', 'дек.'],
    kk: ['қаң.', 'ақп.', 'нау.', 'сәу.', 'мам.', 'мау.', 'шіл.', 'там.', 'қыр.', 'қаз.', 'қар.', 'жел.'],
  };
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) return isoDate;
  const [, year, monthStr, day] = match;
  const monthIndex = Number(monthStr) - 1;
  const list = months[language] ?? months.en;
  const monthName = list[monthIndex] ?? monthStr;
  if (language === 'en') return `${monthName} ${Number(day)}, ${year}`;
  if (language === 'ru') return `${Number(day)} ${monthName} ${year} г.`;
  return `${Number(day)} ${monthName} ${year} ж.`;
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

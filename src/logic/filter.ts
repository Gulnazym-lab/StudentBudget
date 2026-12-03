import type { Transaction, TransactionType } from '../types';

export interface TransactionFilters {
  type: 'all' | TransactionType;
  category: string; // 'all', a Category, or an IncomeSource
  search: string; // free-text note search
  from: string; // YYYY-MM-DD or ''
  to: string; // YYYY-MM-DD or ''
}

export const EMPTY_FILTERS: TransactionFilters = {
  type: 'all',
  category: 'all',
  search: '',
  from: '',
  to: '',
};

export function isFilterActive(filters: TransactionFilters): boolean {
  return (
    filters.type !== 'all' ||
    filters.category !== 'all' ||
    filters.search.trim() !== '' ||
    filters.from !== '' ||
    filters.to !== ''
  );
}

export function filterTransactions(
  transactions: Transaction[],
  filters: TransactionFilters
): Transaction[] {
  const query = filters.search.trim().toLowerCase();
  return transactions.filter((t) => {
    if (filters.type !== 'all' && t.type !== filters.type) return false;
    if (filters.category !== 'all' && t.category !== filters.category && t.source !== filters.category) {
      return false;
    }
    if (filters.from !== '' && t.date < filters.from) return false;
    if (filters.to !== '' && t.date > filters.to) return false;
    if (query !== '' && !t.note.toLowerCase().includes(query)) return false;
    return true;
  });
}

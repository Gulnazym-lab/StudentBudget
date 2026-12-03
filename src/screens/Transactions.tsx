import { useState } from 'react';
import { Plus, Search } from 'lucide-react';
import TransactionList from '../components/TransactionList';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import { EMPTY_FILTERS, filterTransactions, isFilterActive, type TransactionFilters } from '../logic/filter';
import {
  CATEGORIES,
  INCOME_SOURCES,
  type Language,
  type Transaction,
} from '../types';

interface TransactionsProps {
  transactions: Transaction[];
  language: Language;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
  onAdd: () => void;
}

export default function Transactions({ transactions, language, onEdit, onDelete, onAdd }: TransactionsProps) {
  const { t } = useI18n(language);
  const [filters, setFilters] = useState<TransactionFilters>(EMPTY_FILTERS);

  const visible = filterTransactions(transactions, filters);
  const hasFilters = isFilterActive(filters);

  const update = (patch: Partial<TransactionFilters>) => setFilters((prev) => ({ ...prev, ...patch }));

  const selectClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';
  const dateClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';

  return (
    <section aria-labelledby="transactions-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="transactions-heading" className="text-2xl font-bold text-slate-900">
          {t('transactions.title')}
        </h1>
        <button
          type="button"
          onClick={onAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t('transactions.add')}
        </button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" role="search" aria-label={t('transactions.title')}>
        <div>
          <label className="sr-only" htmlFor="filter-type">
            {t('form.type')}
          </label>
          <select
            id="filter-type"
            value={filters.type}
            onChange={(event) => update({ type: event.target.value as TransactionFilters['type'] })}
            className={`${selectClass} w-full`}
          >
            <option value="all">{t('filters.typeAll')}</option>
            <option value="income">{t('form.typeIncome')}</option>
            <option value="expense">{t('form.typeExpense')}</option>
          </select>
        </div>

        <div>
          <label className="sr-only" htmlFor="filter-category">
            {t('form.category')}
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(event) => update({ category: event.target.value })}
            className={`${selectClass} w-full`}
          >
            <option value="all">{t('filters.categoryAll')}</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {t(`category.${category}` as TranslationKey)}
              </option>
            ))}
            {INCOME_SOURCES.map((source) => (
              <option key={source} value={source}>
                {t(`source.${source}` as TranslationKey)}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="sr-only" htmlFor="filter-from">
            {t('filters.from')}
          </label>
          <input
            id="filter-from"
            type="date"
            value={filters.from}
            onChange={(event) => update({ from: event.target.value })}
            aria-label={t('filters.from')}
            className={`${dateClass} w-full`}
          />
        </div>

        <div>
          <label className="sr-only" htmlFor="filter-to">
            {t('filters.to')}
          </label>
          <input
            id="filter-to"
            type="date"
            value={filters.to}
            onChange={(event) => update({ to: event.target.value })}
            aria-label={t('filters.to')}
            className={`${dateClass} w-full`}
          />
        </div>

        <div className="relative sm:col-span-2 lg:col-span-4">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label className="sr-only" htmlFor="filter-search">
            {t('form.note')}
          </label>
          <input
            id="filter-search"
            type="search"
            value={filters.search}
            onChange={(event) => update({ search: event.target.value })}
            placeholder={t('form.notePlaceholder')}
            className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
          />
        </div>
      </div>

      <div className="flex items-center justify-between gap-3">
        <p className="text-sm text-slate-500" aria-live="polite">
          {t('transactions.count', { count: visible.length })}
        </p>
        {hasFilters && (
          <button
            type="button"
            onClick={() => setFilters(EMPTY_FILTERS)}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            {t('filters.reset')}
          </button>
        )}
      </div>

      <TransactionList
        transactions={visible}
        language={language}
        onEdit={onEdit}
        onDelete={onDelete}
        emptyKey={hasFilters ? 'transactions.emptyFiltered' : 'transactions.empty'}
      />
    </section>
  );
}

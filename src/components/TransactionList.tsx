import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from 'lucide-react';
import type { TranslationKey } from '../i18n';
import { useI18n } from '../i18n';
import { formatDate, formatKzt } from '../logic/balance';
import type { Language, Transaction } from '../types';

interface TransactionListProps {
  transactions: Transaction[];
  language: Language;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
  emptyKey?: TranslationKey;
}

export default function TransactionList({
  transactions,
  language,
  onEdit,
  onDelete,
  emptyKey = 'transactions.empty',
}: TransactionListProps) {
  const { t } = useI18n(language);

  if (transactions.length === 0) {
    return (
      <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
        {t(emptyKey)}
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-100 overflow-hidden rounded-xl border border-slate-200 bg-white" aria-label={t('transactions.title')}>
      {transactions.map((transaction) => {
        const isIncome = transaction.type === 'income';
        const categoryLabel = transaction.category
          ? t(`category.${transaction.category}` as TranslationKey)
          : transaction.source
            ? t(`source.${transaction.source}` as TranslationKey)
            : '';
        return (
          <li
            key={transaction.id}
            className="flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-3">
              <span
                className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${
                  isIncome ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'
                }`}
                aria-hidden="true"
              >
                {isIncome ? <ArrowDownLeft className="h-5 w-5" /> : <ArrowUpRight className="h-5 w-5" />}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-medium text-slate-900">
                  {isIncome ? t('form.typeIncome') : t('form.typeExpense')}
                  {categoryLabel && (
                    <span className="ml-2 rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                      {categoryLabel}
                    </span>
                  )}
                </p>
                <p className="truncate text-xs text-slate-500">
                  {formatDate(transaction.date, language)}
                  {transaction.note ? ` · ${transaction.note}` : ''}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pl-12 sm:justify-end sm:pl-0">
              <p
                className={`text-sm font-semibold tabular-nums ${
                  isIncome ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                {isIncome ? '+' : '−'}
                {formatKzt(transaction.amount, language)}
              </p>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => onEdit(transaction)}
                  aria-label={`${t('common.edit')}: ${formatKzt(transaction.amount, language)}`}
                  className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
                >
                  <Pencil className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(transaction)}
                  aria-label={`${t('common.delete')}: ${formatKzt(transaction.amount, language)}`}
                  className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

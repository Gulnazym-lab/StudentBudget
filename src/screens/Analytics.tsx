import { useMemo, useState } from 'react';
import { Table2 } from 'lucide-react';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import {
  analyticsHasData,
  expensesByCategory,
  incomeExpensesByMonth,
  monthKeyOf,
} from '../logic/analytics';
import { formatKzt } from '../logic/balance';
import type { Language, Transaction } from '../types';

interface AnalyticsProps {
  transactions: Transaction[];
  language: Language;
}

const BAR_COLORS = [
  'bg-emerald-600',
  'bg-sky-600',
  'bg-amber-500',
  'bg-rose-500',
  'bg-teal-600',
  'bg-slate-500',
];

export default function Analytics({ transactions, language }: AnalyticsProps) {
  const { t } = useI18n(language);
  const [month, setMonth] = useState(() => monthKeyOf(new Date()));
  const [monthlyView, setMonthlyView] = useState<'chart' | 'table'>('chart');
  const [categoryView, setCategoryView] = useState<'chart' | 'table'>('chart');

  const monthly = useMemo(() => incomeExpensesByMonth(transactions, new Date()), [transactions]);
  const monthOptions = useMemo(() => monthly.map((p) => p.month).slice().reverse(), [monthly]);
  const slices = useMemo(() => expensesByCategory(transactions, month), [transactions, month]);
  const hasData = analyticsHasData(monthly, slices);
  const monthlyHasData = monthly.some((p) => p.income > 0 || p.expenses > 0);
  const categoryHasData = slices.length > 0;

  const maxMonthly = Math.max(...monthly.map((p) => Math.max(p.income, p.expenses)), 1);
  const totalCategoryExpenses = slices.reduce((sum, s) => sum + s.amount, 0);

  const monthText = (key: string): string => {
    try {
      return new Date(`${key}-01T00:00:00`).toLocaleDateString(
        language === 'ru' ? 'ru-RU' : language === 'kk' ? 'kk-KZ' : 'en-US',
        { month: 'short', year: 'numeric' }
      );
    } catch {
      return key;
    }
  };

  const toggleButton = (view: 'chart' | 'table', setView: (v: 'chart' | 'table') => void, tableKey: TranslationKey, chartKey: TranslationKey) => (
    <button
      type="button"
      onClick={() => setView(view === 'chart' ? 'table' : 'chart')}
      className="inline-flex items-center gap-2 rounded-lg border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
    >
      <Table2 className="h-4 w-4" aria-hidden="true" />
      {view === 'chart' ? t(tableKey) : t(chartKey)}
    </button>
  );

  const monthlySummary = monthly
    .filter((p) => p.income > 0 || p.expenses > 0)
    .map((p) => `${monthText(p.month)}: ${p.income}/${p.expenses}`)
    .join(', ');
  const categorySummary = slices
    .map((s) => `${t(`category.${s.category}` as TranslationKey)}: ${s.amount}`)
    .join(', ');

  const tableClass = 'min-w-full text-sm text-slate-700';
  const thClass = 'border-b border-slate-200 px-3 py-2 text-left font-semibold text-slate-900';
  const tdClass = 'border-b border-slate-100 px-3 py-2 tabular-nums';

  return (
    <section aria-labelledby="analytics-heading" className="space-y-6">
      <h1 id="analytics-heading" className="text-2xl font-bold text-slate-900">
        {t('analytics.title')}
      </h1>

      {!hasData && (
        <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          {t('analytics.emptyMonthly')}
        </p>
      )}

      {/* FR-12: income vs expenses, last 12 months */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-semibold text-slate-900">{t('analytics.incomeExpenseChart')}</h2>
            <p className="mt-0.5 text-xs text-slate-500">{t('analytics.incomeExpenseHint')}</p>
          </div>
          {toggleButton(monthlyView, setMonthlyView, 'analytics.viewAsTable', 'analytics.viewAsChart')}
        </div>

        {monthlyView === 'chart' ? (
          monthlyHasData ? (
            <div role="img" aria-label={`${t('analytics.incomeExpenseChart')}. ${t('analytics.chartSummary', { summary: monthlySummary })}`}>
              <div className="mt-4 flex h-48 items-end gap-1.5 sm:gap-3">
                {monthly.map((point) => (
                  <div key={point.month} className="flex flex-1 flex-col items-center gap-1">
                    <div className="flex h-40 w-full items-end justify-center gap-0.5">
                      <div
                        className="w-1/2 max-w-6 rounded-t bg-emerald-600"
                        style={{ height: `${(point.income / maxMonthly) * 100}%` }}
                        title={`${t('analytics.legendIncome')} ${monthText(point.month)}: ${formatKzt(point.income, language)}`}
                      />
                      <div
                        className="w-1/2 max-w-6 rounded-t bg-rose-500"
                        style={{ height: `${(point.expenses / maxMonthly) * 100}%` }}
                        title={`${t('analytics.legendExpenses')} ${monthText(point.month)}: ${formatKzt(point.expenses, language)}`}
                      />
                    </div>
                    <span className="text-[10px] text-slate-500 sm:text-xs">
                      {monthText(point.month).split(' ')[0]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-center gap-6 text-xs text-slate-700">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-emerald-600" aria-hidden="true" />
                  {t('analytics.legendIncome')}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-3 w-3 rounded-sm bg-rose-500" aria-hidden="true" />
                  {t('analytics.legendExpenses')}
                </span>
              </div>
            </div>
          ) : (
            <p className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-sm text-slate-500">
              {t('analytics.emptyMonthly')}
            </p>
          )
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className={tableClass}>
              <caption className="sr-only">{t('analytics.incomeExpenseChart')}</caption>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>{t('analytics.categoryMonth')}</th>
                  <th scope="col" className={thClass}>{t('analytics.tableIncome')}</th>
                  <th scope="col" className={thClass}>{t('analytics.tableExpenses')}</th>
                </tr>
              </thead>
              <tbody>
                {monthly.map((point) => (
                  <tr key={point.month}>
                    <td className={tdClass}>{monthText(point.month)}</td>
                    <td className={tdClass}>{formatKzt(point.income, language)}</td>
                    <td className={tdClass}>{formatKzt(point.expenses, language)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* FR-13: expenses by category for the selected month */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-slate-900">{t('analytics.categoryChart')}</h2>
          <div className="flex items-center gap-3">
            <label htmlFor="analytics-month" className="sr-only">
              {t('analytics.categoryMonth')}
            </label>
            <select
              id="analytics-month"
              value={month}
              onChange={(event) => setMonth(event.target.value)}
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
            >
              {monthOptions.map((m) => (
                <option key={m} value={m}>
                  {monthText(m)}
                </option>
              ))}
            </select>
            {toggleButton(categoryView, setCategoryView, 'analytics.viewAsTable', 'analytics.viewAsChart')}
          </div>
        </div>

        {categoryView === 'chart' ? (
          categoryHasData ? (
            <div role="img" aria-label={`${t('analytics.categoryChart')}. ${t('analytics.chartSummary', { summary: categorySummary })}`}>
              <div className="mt-4 space-y-3">
                {slices.map((slice, index) => {
                  const share = Math.round((slice.amount / totalCategoryExpenses) * 100);
                  return (
                    <div key={slice.category}>
                      <div className="flex items-center justify-between text-sm">
                        <span className="inline-flex items-center gap-2 text-slate-700">
                          <span
                            className={`h-3 w-3 rounded-sm ${BAR_COLORS[index % BAR_COLORS.length]}`}
                            aria-hidden="true"
                          />
                          {t(`category.${slice.category}` as TranslationKey)}
                        </span>
                        <span className="tabular-nums text-slate-600">
                          {formatKzt(slice.amount, language)} · {share}%
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                        <div
                          className={`h-full rounded-full ${BAR_COLORS[index % BAR_COLORS.length]}`}
                          style={{ width: `${share}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <p className="mt-3 text-xs text-slate-500">
                {t('analytics.totalExpenses')}: {formatKzt(totalCategoryExpenses, language)}
              </p>
            </div>
          ) : (
            <p className="mt-4 rounded-lg bg-slate-50 p-4 text-center text-sm text-slate-500">
              {t('analytics.emptyCategory')}
            </p>
          )
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className={tableClass}>
              <caption className="sr-only">{t('analytics.categoryChart')}</caption>
              <thead>
                <tr>
                  <th scope="col" className={thClass}>{t('analytics.tableCategory')}</th>
                  <th scope="col" className={thClass}>{t('analytics.tableExpenses')}</th>
                  <th scope="col" className={thClass}>{t('analytics.tableShare')}</th>
                </tr>
              </thead>
              <tbody>
                {slices.map((slice) => (
                  <tr key={slice.category}>
                    <td className={tdClass}>{t(`category.${slice.category}` as TranslationKey)}</td>
                    <td className={tdClass}>{formatKzt(slice.amount, language)}</td>
                    <td className={tdClass}>
                      {Math.round((slice.amount / totalCategoryExpenses) * 100)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

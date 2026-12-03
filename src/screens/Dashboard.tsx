import { ArrowRight, TrendingDown, TrendingUp, Wallet } from 'lucide-react';
import TransactionList from '../components/TransactionList';
import { useI18n } from '../i18n';
import { formatKzt } from '../logic/balance';
import type { AppData, Language, Transaction } from '../types';
import { appSummary } from '../logic/balance';

interface DashboardProps {
  data: AppData;
  language: Language;
  onEdit: (transaction: Transaction) => void;
  onDelete: (transaction: Transaction) => void;
  onAdd: () => void;
  onNavigate: (screen: string) => void;
}

export default function Dashboard({ data, language, onEdit, onDelete, onAdd, onNavigate }: DashboardProps) {
  const { t } = useI18n(language);
  const summary = appSummary(data);

  return (
    <section aria-labelledby="dashboard-heading" className="space-y-6">
      <h1 id="dashboard-heading" className="text-2xl font-bold text-slate-900">
        {t('dashboard.title')}
      </h1>

      <div className="rounded-2xl bg-emerald-700 p-6 text-white shadow-sm sm:p-8">
        <div className="flex items-center gap-2 text-emerald-100">
          <Wallet className="h-5 w-5" aria-hidden="true" />
          <p className="text-sm font-medium">{t('dashboard.balance')}</p>
        </div>
        <p className="mt-2 text-4xl font-bold tabular-nums sm:text-5xl" aria-live="polite">
          {formatKzt(summary.balance, language)}
        </p>
        <button
          type="button"
          onClick={onAdd}
          className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
        >
          {t('dashboard.addTransaction')}
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-emerald-700">
            <TrendingUp className="h-5 w-5" aria-hidden="true" />
            <p className="text-sm font-medium">{t('dashboard.income')}</p>
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
            {formatKzt(summary.monthIncome, language)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t('dashboard.totalIncome')}: {formatKzt(summary.income, language)}
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2 text-red-700">
            <TrendingDown className="h-5 w-5" aria-hidden="true" />
            <p className="text-sm font-medium">{t('dashboard.expenses')}</p>
          </div>
          <p className="mt-2 text-2xl font-bold tabular-nums text-slate-900">
            {formatKzt(summary.monthExpenses, language)}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            {t('dashboard.totalExpenses')}: {formatKzt(summary.expenses, language)}
          </p>
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">{t('dashboard.recent')}</h2>
          <button
            type="button"
            onClick={() => onNavigate('transactions')}
            className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-medium text-emerald-700 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            {t('dashboard.goToTransactions')}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <TransactionList
          transactions={summary.recent}
          language={language}
          onEdit={onEdit}
          onDelete={onDelete}
          emptyKey="dashboard.recentEmpty"
        />
      </div>
    </section>
  );
}

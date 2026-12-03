import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import BudgetCard from '../components/BudgetCard';
import BudgetForm from '../components/BudgetForm';
import Modal from '../components/Modal';
import { useI18n } from '../i18n';
import { spentForCategoryInMonth } from '../logic/budget';
import { currentMonthKey, formatMonth } from '../logic/balance';
import type { Budget, Language, Transaction } from '../types';

interface MonthlyBudgetProps {
  transactions: Transaction[];
  budgets: Budget[];
  language: Language;
  onSaveBudget: (budget: Budget) => void;
  onDeleteBudget: (budget: Budget) => void;
}

function monthOptions(language: Language): { value: string; label: string }[] {
  const options: { value: string; label: string }[] = [];
  const now = new Date();
  for (let offset = 0; offset < 12; offset += 1) {
    const d = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = formatMonth(value, language);
    options.push({ value, label });
  }
  return options;
}

export default function MonthlyBudget({
  transactions,
  budgets,
  language,
  onSaveBudget,
  onDeleteBudget,
}: MonthlyBudgetProps) {
  const { t } = useI18n(language);
  const [month, setMonth] = useState(() => currentMonthKey());
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Budget | null>(null);
  const [deleting, setDeleting] = useState<Budget | null>(null);
  const options = useMemo(() => monthOptions(language), [language]);

  const monthBudgets = budgets.filter((b) => b.month === month);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (budget: Budget) => {
    setEditing(budget);
    setFormOpen(true);
  };

  const selectClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';

  return (
    <section aria-labelledby="budget-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="budget-heading" className="text-2xl font-bold text-slate-900">
          {t('budget.title')}
        </h1>
        <div className="flex items-center gap-3">
          <label htmlFor="budget-month" className="sr-only">
            {t('budget.month')}
          </label>
          <select
            id="budget-month"
            value={month}
            onChange={(event) => setMonth(event.target.value)}
            className={selectClass}
          >
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            {t('budget.add')}
          </button>
        </div>
      </div>

      {monthBudgets.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          {t('budget.empty')}
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {monthBudgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              spent={spentForCategoryInMonth(transactions, month, budget.category)}
              language={language}
              onEdit={openEdit}
              onDelete={setDeleting}
            />
          ))}
        </div>
      )}

      <Modal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        title={editing ? t('budget.edit') : t('budget.add')}
        language={language}
      >
        <BudgetForm
          language={language}
          month={month}
          budgets={budgets}
          editing={editing}
          onSave={(budget) => {
            onSaveBudget(budget);
            setFormOpen(false);
            setEditing(null);
          }}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      </Modal>

      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title={t('common.delete')}
        language={language}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-700">{t('budget.deleteConfirm')}</p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleting(null)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={() => {
                if (deleting) onDeleteBudget(deleting);
                setDeleting(null);
              }}
              className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
            >
              {t('common.delete')}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}

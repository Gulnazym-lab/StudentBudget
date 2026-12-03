import { useState } from 'react';
import { Info, Plus } from 'lucide-react';
import GoalCard from '../components/GoalCard';
import GoalForm from '../components/GoalForm';
import FormField from '../components/FormField';
import Modal from '../components/Modal';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import type { Language, SavingsGoal } from '../types';

interface SavingsGoalsProps {
  goals: SavingsGoal[];
  language: Language;
  onSaveGoal: (goal: SavingsGoal) => void;
  onDeleteGoal: (goal: SavingsGoal) => void;
  onAddMoney: (goalId: string, amount: number) => void;
}

export default function SavingsGoals({ goals, language, onSaveGoal, onDeleteGoal, onAddMoney }: SavingsGoalsProps) {
  const { t } = useI18n(language);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<SavingsGoal | null>(null);
  const [deleting, setDeleting] = useState<SavingsGoal | null>(null);
  const [moneyGoal, setMoneyGoal] = useState<SavingsGoal | null>(null);
  const [moneyAmount, setMoneyAmount] = useState('');
  const [moneyError, setMoneyError] = useState<TranslationKey | null>(null);

  const openAdd = () => {
    setEditing(null);
    setFormOpen(true);
  };
  const openEdit = (goal: SavingsGoal) => {
    setEditing(goal);
    setFormOpen(true);
  };

  const closeMoneyModal = () => {
    setMoneyGoal(null);
    setMoneyAmount('');
    setMoneyError(null);
  };

  const handleAddMoney = (event: React.FormEvent) => {
    event.preventDefault();
    if (!moneyGoal) return;
    const trimmed = moneyAmount.trim().replace(/\s/g, '');
    const amount = Number(trimmed);
    if (trimmed === '' || !Number.isFinite(amount) || !Number.isInteger(amount) || amount <= 0) {
      setMoneyError('goals.errorAmountToAdd');
      return;
    }
    onAddMoney(moneyGoal.id, amount);
    closeMoneyModal();
  };

  const inputClass =
    'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';

  return (
    <section aria-labelledby="goals-heading" className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 id="goals-heading" className="text-2xl font-bold text-slate-900">
          {t('goals.title')}
        </h1>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          {t('goals.add')}
        </button>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-sky-200 bg-sky-50 p-4 text-sm leading-relaxed text-sky-900">
        <Info className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
        <p>{t('goals.goalNote')}</p>
      </div>

      {goals.length === 0 ? (
        <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-500">
          {t('goals.empty')}
        </p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((goal) => (
            <GoalCard
              key={goal.id}
              goal={goal}
              language={language}
              onEdit={openEdit}
              onDelete={setDeleting}
              onAddMoney={setMoneyGoal}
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
        title={editing ? t('goals.edit') : t('goals.add')}
        language={language}
      >
        <GoalForm
          language={language}
          editing={editing}
          onSave={(goal) => {
            onSaveGoal(goal);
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
        open={moneyGoal !== null}
        onClose={closeMoneyModal}
        title={t('goals.addMoneyTitle')}
        language={language}
      >
        <form onSubmit={handleAddMoney} noValidate className="space-y-4">
          {moneyGoal && (
            <p className="text-sm text-slate-600">
              {moneyGoal.name} · {t('goals.saved')}: {moneyGoal.savedKzt} / {moneyGoal.targetKzt} KZT
            </p>
          )}
          <FormField
            label={t('goals.addMoneyAmount')}
            htmlFor="goal-money-amount"
            error={moneyError ? t(moneyError) : undefined}
          >
            <input
              id="goal-money-amount"
              type="text"
              inputMode="numeric"
              autoComplete="off"
              value={moneyAmount}
              onChange={(event) => {
                setMoneyAmount(event.target.value);
                setMoneyError(null);
              }}
              aria-invalid={moneyError !== null}
              aria-describedby={moneyError ? 'goal-money-amount-error' : undefined}
              className={inputClass}
            />
          </FormField>
          <p className="text-xs text-slate-500">{t('goals.goalNote')}</p>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={closeMoneyModal}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              {t('common.cancel')}
            </button>
            <button
              type="submit"
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              {t('goals.addMoney')}
            </button>
          </div>
        </form>
      </Modal>

      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title={t('common.delete')}
        language={language}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-700">{t('goals.deleteConfirm')}</p>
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
                if (deleting) onDeleteGoal(deleting);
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

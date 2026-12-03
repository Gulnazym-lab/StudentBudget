import { Pencil, Plus, Target, Trash2 } from 'lucide-react';
import { useI18n } from '../i18n';
import { goalBarPercent, goalProgressPercent, goalRemaining, isGoalComplete } from '../logic/goals';
import { formatDate, formatKzt } from '../logic/balance';
import type { Language, SavingsGoal } from '../types';

interface GoalCardProps {
  goal: SavingsGoal;
  language: Language;
  onEdit: (goal: SavingsGoal) => void;
  onDelete: (goal: SavingsGoal) => void;
  onAddMoney: (goal: SavingsGoal) => void;
}

export default function GoalCard({ goal, language, onEdit, onDelete, onAddMoney }: GoalCardProps) {
  const { t } = useI18n(language);
  const percent = goalProgressPercent(goal);
  const barPercent = goalBarPercent(goal);
  const complete = isGoalComplete(goal);
  const remaining = goalRemaining(goal);

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
            <Target className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-semibold text-slate-900">{goal.name}</h3>
            <p className="mt-0.5 text-xs text-slate-500">
              {formatKzt(goal.savedKzt, language)} / {formatKzt(goal.targetKzt, language)}
              {goal.deadline ? ` · ${t('goals.deadlineBy', { date: formatDate(goal.deadline, language) })}` : ''}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(goal)}
            aria-label={`${t('common.edit')}: ${goal.name}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(goal)}
            aria-label={`${t('common.delete')}: ${goal.name}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Progress bar capped at 100%; state is duplicated in text (FR-11, NFR-03). */}
      <div
        className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${goal.name}: ${t('goals.progress', { percent })}`}
      >
        <div
          className={`h-full rounded-full ${complete ? 'bg-emerald-600' : 'bg-sky-600'}`}
          style={{ width: `${barPercent}%` }}
        />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm font-semibold text-slate-900" aria-live="polite">
          {t('goals.progress', { percent })}
        </p>
        {!complete && remaining > 0 && (
          <p className="text-xs tabular-nums text-slate-500">
            {t('goals.remaining')}: {formatKzt(remaining, language)}
          </p>
        )}
        {complete && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            {t('goals.complete')}
          </span>
        )}
      </div>

      <button
        type="button"
        onClick={() => onAddMoney(goal)}
        className="mt-3 inline-flex items-center gap-2 rounded-lg border border-emerald-600 px-3 py-1.5 text-sm font-medium text-emerald-700 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
        {t('goals.addMoney')}
      </button>
    </div>
  );
}

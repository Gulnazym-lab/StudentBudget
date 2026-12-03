import { AlertTriangle, CircleCheck, Pencil, Trash2, TriangleAlert } from 'lucide-react';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import { budgetPercent, budgetStatus, type BudgetStatus } from '../logic/budget';
import { formatKzt } from '../logic/balance';
import type { Budget, Language } from '../types';

interface BudgetCardProps {
  budget: Budget;
  spent: number;
  language: Language;
  onEdit: (budget: Budget) => void;
  onDelete: (budget: Budget) => void;
}

const STATUS_STYLE: Record<
  BudgetStatus,
  { bar: string; icon: typeof CircleCheck; text: string; labelKey: TranslationKey; ring: string }
> = {
  ok: {
    bar: 'bg-emerald-600',
    icon: CircleCheck,
    text: 'text-emerald-800',
    labelKey: 'budget.statusOk',
    ring: 'border-slate-200',
  },
  warning: {
    bar: 'bg-amber-500',
    icon: AlertTriangle,
    text: 'text-amber-800',
    labelKey: 'budget.statusWarning',
    ring: 'border-amber-300',
  },
  over: {
    bar: 'bg-red-600',
    icon: TriangleAlert,
    text: 'text-red-800',
    labelKey: 'budget.statusOver',
    ring: 'border-red-300',
  },
};

export default function BudgetCard({ budget, spent, language, onEdit, onDelete }: BudgetCardProps) {
  const { t } = useI18n(language);
  const status = budgetStatus(spent, budget.limitKzt);
  const percent = budgetPercent(spent, budget.limitKzt);
  const style = STATUS_STYLE[status];
  const Icon = style.icon;
  const remaining = Math.max(budget.limitKzt - spent, 0);
  const overBy = Math.max(spent - budget.limitKzt, 0);
  const barWidth = Math.min(percent, 100);

  return (
    <div className={`rounded-2xl border bg-white p-5 ${style.ring}`}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900">
            {t(`category.${budget.category}` as TranslationKey)}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            {t('budget.limitLabel')}: {formatKzt(budget.limitKzt, language)}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => onEdit(budget)}
            aria-label={`${t('common.edit')}: ${t(`category.${budget.category}` as TranslationKey)}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <Pencil className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(budget)}
            aria-label={`${t('common.delete')}: ${t(`category.${budget.category}` as TranslationKey)}`}
            className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Progress bar: the state is also encoded in the icon and text label,
          never in color alone (FR-09, NFR-03). */}
      <div
        className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={t('budget.percentUsed', { percent })}
      >
        <div className={`h-full rounded-full ${style.bar}`} style={{ width: `${barWidth}%` }} />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm tabular-nums text-slate-700">
          {t('budget.spent')}: <span className="font-semibold">{formatKzt(spent, language)}</span>
        </p>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${style.text} bg-slate-100`}
        >
          <Icon className="h-4 w-4" aria-hidden="true" />
          {t(style.labelKey)} · {t('budget.percentUsed', { percent })}
        </span>
      </div>

      <p className="mt-1 text-xs tabular-nums text-slate-500">
        {overBy > 0
          ? `${t('budget.overBy')} ${formatKzt(overBy, language)}`
          : `${t('budget.remaining')} ${formatKzt(remaining, language)}`}
      </p>
      {spent === 0 && (
        <p className="mt-1 text-xs text-slate-400">{t('budget.noSpending')}</p>
      )}
    </div>
  );
}

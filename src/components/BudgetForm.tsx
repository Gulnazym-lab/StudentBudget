import { useState } from 'react';
import FormField from './FormField';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import { validateBudgetInput } from '../logic/validation';
import { CATEGORIES, createId, type Budget, type Language } from '../types';

interface BudgetFormProps {
  language: Language;
  month: string; // YYYY-MM
  budgets: Budget[]; // all budgets, for duplicate checking
  editing: Budget | null;
  onSave: (budget: Budget) => void;
  onCancel: () => void;
}

export default function BudgetForm({ language, month, budgets, editing, onSave, onCancel }: BudgetFormProps) {
  const { t } = useI18n(language);
  const [category, setCategory] = useState(editing?.category ?? '');
  const [limit, setLimit] = useState(editing ? String(editing.limitKzt) : '');
  const [errors, setErrors] = useState<{ field: string; messageKey: TranslationKey }[]>([]);
  const [, setSubmitted] = useState(false);

  const errorFor = (field: string): string | undefined => {
    const found = errors.find((e) => e.field === field);
    return found ? t(found.messageKey) : undefined;
  };

  const categoryError = errorFor('category');
  const limitError = errorFor('limit');

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validateBudgetInput(category, limit, month, budgets, editing?.id);
    setErrors(nextErrors);
    if (nextErrors.length > 0) return;

    onSave({
      id: editing?.id ?? createId(),
      category: category as Budget['category'],
      month,
      limitKzt: Number(limit.trim().replace(/\s/g, '')),
    });
  };

  const inputClass =
    'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';
  const selectClass =
    'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <p className="text-sm text-slate-500">
        {t('budget.month')}: <span className="font-medium text-slate-700">{month}</span>
      </p>

      <FormField label={t('form.category')} htmlFor="budget-category" error={categoryError}>
        <select
          id="budget-category"
          value={category}
          onChange={(event) => setCategory(event.target.value)}
          aria-invalid={Boolean(categoryError)}
          aria-describedby={categoryError ? 'budget-category-error' : undefined}
          disabled={editing !== null}
          className={`${selectClass} ${editing ? 'opacity-60' : ''}`}
        >
          <option value="">{t('form.choose')}</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {t(`category.${c}` as TranslationKey)}
            </option>
          ))}
        </select>
      </FormField>

      <FormField label={t('budget.limit')} htmlFor="budget-limit" error={limitError}>
        <input
          id="budget-limit"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={t('form.amountPlaceholder')}
          value={limit}
          onChange={(event) => setLimit(event.target.value)}
          aria-invalid={Boolean(limitError)}
          aria-describedby={limitError ? 'budget-limit-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
        >
          {t('common.cancel')}
        </button>
        <button
          type="submit"
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
        >
          {t('common.save')}
        </button>
      </div>
    </form>
  );
}

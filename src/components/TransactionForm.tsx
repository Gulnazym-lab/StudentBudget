import { useEffect, useMemo, useState } from 'react';
import FormField from './FormField';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import { validateTransaction } from '../logic/validation';
import {
  CATEGORIES,
  INCOME_SOURCES,
  MAX_NOTE_LENGTH,
  createId,
  type Language,
  type Transaction,
  type TransactionType,
} from '../types';

interface TransactionFormProps {
  language: Language;
  editing: Transaction | null;
  onSave: (transaction: Transaction) => void;
  onCancel: () => void;
}

interface FormState {
  type: TransactionType;
  amount: string;
  date: string;
  category: string;
  source: string;
  note: string;
}

function todayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function TransactionForm({ language, editing, onSave, onCancel }: TransactionFormProps) {
  const { t } = useI18n(language);
  const [form, setForm] = useState<FormState>(() =>
    editing
      ? {
          type: editing.type,
          amount: String(editing.amount),
          date: editing.date,
          category: editing.category ?? '',
          source: editing.source ?? '',
          note: editing.note,
        }
      : { type: 'expense', amount: '', date: todayIso(), category: '', source: '', note: '' }
  );
  const [errors, setErrors] = useState<{ field: string; messageKey: TranslationKey }[]>([]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!submitted) return;
    setErrors(
      validateTransaction({
        type: form.type,
        amountRaw: form.amount,
        date: form.date,
        category: (form.category || null) as Transaction['category'],
        source: (form.source || null) as Transaction['source'],
        note: form.note,
      })
    );
  }, [form, submitted]);

  const errorFor = (field: string): string | undefined => {
    const found = errors.find((e) => e.field === field);
    return found ? t(found.messageKey) : undefined;
  };

  const update = (patch: Partial<FormState>) => setForm((prev) => ({ ...prev, ...patch }));

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitted(true);

    const category = (form.type === 'expense' ? form.category || null : null) as Transaction['category'];
    const source = (form.type === 'income' ? form.source || null : null) as Transaction['source'];
    const nextErrors = validateTransaction({
      type: form.type,
      amountRaw: form.amount,
      date: form.date,
      category,
      source,
      note: form.note.trim(),
    });
    setErrors(nextErrors);
    if (nextErrors.length > 0) return;

    const amount = Number(form.amount.trim().replace(/\s/g, ''));
    onSave({
      id: editing?.id ?? createId(),
      type: form.type,
      amount,
      date: form.date,
      category,
      source,
      note: form.note.trim(),
    });
  };

  const amountError = errorFor('amount');
  const selectClass = useMemo(
    () =>
      'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30',
    []
  );
  const inputClass = useMemo(
    () =>
      'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30',
    []
  );

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <fieldset>
        <legend className="mb-1.5 block text-sm font-medium text-slate-700">{t('form.type')}</legend>
        <div className="grid grid-cols-2 gap-2" role="radiogroup" aria-label={t('form.type')}>
          {(['expense', 'income'] as TransactionType[]).map((typeValue) => (
            <button
              key={typeValue}
              type="button"
              role="radio"
              aria-checked={form.type === typeValue}
              onClick={() => update({ type: typeValue })}
              className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                form.type === typeValue
                  ? typeValue === 'income'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-red-500 bg-red-50 text-red-800'
                  : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {typeValue === 'income' ? t('form.typeIncome') : t('form.typeExpense')}
            </button>
          ))}
        </div>
      </fieldset>

      <FormField label={t('form.amount')} htmlFor="tx-amount" error={amountError}>
        <input
          id="tx-amount"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          placeholder={t('form.amountPlaceholder')}
          value={form.amount}
          onChange={(event) => update({ amount: event.target.value })}
          aria-invalid={Boolean(amountError)}
          aria-describedby={amountError ? 'tx-amount-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField label={t('form.date')} htmlFor="tx-date" error={errorFor('date')}>
        <input
          id="tx-date"
          type="date"
          value={form.date}
          onChange={(event) => update({ date: event.target.value })}
          aria-invalid={Boolean(errorFor('date'))}
          aria-describedby={errorFor('date') ? 'tx-date-error' : undefined}
          className={inputClass}
        />
      </FormField>

      {form.type === 'expense' ? (
        <FormField label={t('form.category')} htmlFor="tx-category" error={errorFor('category')}>
          <select
            id="tx-category"
            value={form.category}
            onChange={(event) => update({ category: event.target.value })}
            aria-invalid={Boolean(errorFor('category'))}
            aria-describedby={errorFor('category') ? 'tx-category-error' : undefined}
            className={selectClass}
          >
            <option value="">{t('form.choose')}</option>
            {CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {t(`category.${category}` as TranslationKey)}
              </option>
            ))}
          </select>
        </FormField>
      ) : (
        <FormField label={t('form.source')} htmlFor="tx-source" error={errorFor('source')}>
          <select
            id="tx-source"
            value={form.source}
            onChange={(event) => update({ source: event.target.value })}
            aria-invalid={Boolean(errorFor('source'))}
            aria-describedby={errorFor('source') ? 'tx-source-error' : undefined}
            className={selectClass}
          >
            <option value="">{t('form.choose')}</option>
            {INCOME_SOURCES.map((source) => (
              <option key={source} value={source}>
                {t(`source.${source}` as TranslationKey)}
              </option>
            ))}
          </select>
        </FormField>
      )}

      <FormField
        label={t('form.note')}
        htmlFor="tx-note"
        error={errorFor('note')}
        hint={`${form.note.length}/${MAX_NOTE_LENGTH}`}
      >
        <input
          id="tx-note"
          type="text"
          maxLength={MAX_NOTE_LENGTH}
          value={form.note}
          onChange={(event) => update({ note: event.target.value })}
          aria-invalid={Boolean(errorFor('note'))}
          aria-describedby={errorFor('note') ? 'tx-note-error' : undefined}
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

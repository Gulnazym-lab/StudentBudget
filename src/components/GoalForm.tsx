import { useState } from 'react';
import FormField from './FormField';
import { useI18n } from '../i18n';
import type { TranslationKey } from '../i18n';
import { validateGoalInput } from '../logic/validation';
import { createId, type Language, type SavingsGoal } from '../types';

interface GoalFormProps {
  language: Language;
  editing: SavingsGoal | null;
  onSave: (goal: SavingsGoal) => void;
  onCancel: () => void;
}

export default function GoalForm({ language, editing, onSave, onCancel }: GoalFormProps) {
  const { t } = useI18n(language);
  const [name, setName] = useState(editing?.name ?? '');
  const [target, setTarget] = useState(editing ? String(editing.targetKzt) : '');
  const [saved, setSaved] = useState(editing ? String(editing.savedKzt) : '');
  const [deadline, setDeadline] = useState(editing?.deadline ?? '');
  const [errors, setErrors] = useState<{ field: string; messageKey: TranslationKey }[]>([]);

  const errorFor = (field: string): string | undefined => {
    const found = errors.find((e) => e.field === field);
    return found ? t(found.messageKey) : undefined;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors = validateGoalInput({ name, targetRaw: target, savedRaw: saved, deadline });
    setErrors(nextErrors);
    if (nextErrors.length > 0) return;

    const targetKzt = Number(target.trim().replace(/\s/g, ''));
    const savedKzt = saved.trim() === '' ? 0 : Number(saved.trim().replace(/\s/g, ''));
    onSave({
      id: editing?.id ?? createId(),
      name: name.trim(),
      targetKzt,
      savedKzt,
      deadline: deadline === '' ? null : deadline,
    });
  };

  const inputClass =
    'block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <FormField label={t('goals.name')} htmlFor="goal-name" error={errorFor('name')}>
        <input
          id="goal-name"
          type="text"
          maxLength={50}
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder={t('goals.namePlaceholder')}
          aria-invalid={Boolean(errorFor('name'))}
          aria-describedby={errorFor('name') ? 'goal-name-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField label={t('goals.target')} htmlFor="goal-target" error={errorFor('target')}>
        <input
          id="goal-target"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={target}
          onChange={(event) => setTarget(event.target.value)}
          aria-invalid={Boolean(errorFor('target'))}
          aria-describedby={errorFor('target') ? 'goal-target-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField
        label={t('goals.savedInitial')}
        htmlFor="goal-saved"
        error={errorFor('saved')}
        hint={t('goals.goalNote')}
      >
        <input
          id="goal-saved"
          type="text"
          inputMode="numeric"
          autoComplete="off"
          value={saved}
          onChange={(event) => setSaved(event.target.value)}
          aria-invalid={Boolean(errorFor('saved'))}
          aria-describedby={errorFor('saved') ? 'goal-saved-error' : undefined}
          className={inputClass}
        />
      </FormField>

      <FormField label={t('goals.deadline')} htmlFor="goal-deadline" error={errorFor('deadline')}>
        <input
          id="goal-deadline"
          type="date"
          value={deadline ?? ''}
          onChange={(event) => setDeadline(event.target.value)}
          aria-invalid={Boolean(errorFor('deadline'))}
          aria-describedby={errorFor('deadline') ? 'goal-deadline-error' : undefined}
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

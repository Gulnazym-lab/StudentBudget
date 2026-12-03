import { useState } from 'react';
import { AlertTriangle, Database, Languages } from 'lucide-react';
import Modal from '../components/Modal';
import { LANGUAGES, useI18n } from '../i18n';
import type { AppData, Language } from '../types';

interface SettingsProps {
  data: AppData;
  language: Language;
  onLanguageChange: (language: Language) => void;
  onDeleteAll: () => void;
}

export default function Settings({ data, language, onLanguageChange, onDeleteAll }: SettingsProps) {
  const { t } = useI18n(language);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [confirmationText, setConfirmationText] = useState('');
  const [showMismatch, setShowMismatch] = useState(false);

  const canDelete = confirmationText === 'DELETE';

  const openConfirm = () => {
    setConfirmationText('');
    setShowMismatch(false);
    setConfirmOpen(true);
  };

  const handleDelete = () => {
    if (!canDelete) {
      setShowMismatch(true);
      return;
    }
    setConfirmOpen(false);
    onDeleteAll();
  };

  return (
    <section aria-labelledby="settings-heading" className="space-y-6">
      <h1 id="settings-heading" className="text-2xl font-bold text-slate-900">
        {t('settings.title')}
      </h1>

      <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2 text-slate-900">
          <Languages className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-semibold">{t('settings.languageHeading')}</h2>
        </div>
        <fieldset className="mt-3">
          <legend className="sr-only">{t('settings.languageHeading')}</legend>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label={t('settings.languageHeading')}>
            {LANGUAGES.map(({ code, label }) => (
              <button
                key={code}
                type="button"
                role="radio"
                aria-checked={language === code}
                onClick={() => onLanguageChange(code)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                  language === code
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                    : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-50'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </fieldset>
        <p className="mt-2 text-xs text-slate-500">{t('settings.languageHint')}</p>
      </div>

      <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2 text-slate-900">
          <Database className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-semibold">{t('settings.aboutData')}</h2>
        </div>
        <p className="mt-2 text-sm text-slate-700">
          {t('settings.dataSummary', { count: data.transactions.length })}
        </p>
      </div>

      <div className="max-w-2xl rounded-2xl border border-red-200 bg-red-50 p-5">
        <h2 className="font-semibold text-red-900">{t('settings.dangerHeading')}</h2>
        <button
          type="button"
          onClick={openConfirm}
          className="mt-3 rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
        >
          {t('settings.deleteAll')}
        </button>
      </div>

      <Modal
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        title={t('settings.deleteAllConfirmTitle')}
        language={language}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-700">{t('settings.deleteAllConfirmText')}</p>
          <div className="flex items-start gap-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-sm text-amber-900">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <label htmlFor="delete-confirmation" className="flex-1">
              {t('settings.deleteAllPrompt')}
              <input
                id="delete-confirmation"
                type="text"
                value={confirmationText}
                onChange={(event) => {
                  setConfirmationText(event.target.value);
                  setShowMismatch(false);
                }}
                placeholder={t('settings.deleteAllPlaceholder')}
                autoComplete="off"
                className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900 placeholder:text-slate-400 focus:border-red-600 focus:outline-none focus:ring-2 focus:ring-red-600/30"
              />
            </label>
          </div>
          {showMismatch && !canDelete && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {t('settings.deleteAllMismatch')}
            </p>
          )}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setConfirmOpen(false)}
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
            >
              {t('common.cancel')}
            </button>
            <button
              type="button"
              onClick={handleDelete}
              aria-disabled={!canDelete}
              className={`rounded-lg px-4 py-2 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600 ${
                canDelete
                  ? 'bg-red-700 text-white hover:bg-red-800'
                  : 'cursor-not-allowed bg-red-200 text-red-500'
              }`}
            >
              {t('settings.deleteAllButton')}
            </button>
          </div>
        </div>
      </Modal>
    </section>
  );
}

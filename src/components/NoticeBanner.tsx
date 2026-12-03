import { useState } from 'react';
import { AlertTriangle, ShieldCheck } from 'lucide-react';
import type { TranslationKey } from '../i18n';
import { useI18n } from '../i18n';
import type { Language } from '../types';

interface NoticeBannerProps {
  messageKey: TranslationKey;
  tone: 'privacy' | 'warning';
  onDismiss?: () => void;
  language: Language;
}

export default function NoticeBanner({ messageKey, tone, onDismiss, language }: NoticeBannerProps) {
  const { t } = useI18n(language);
  const isPrivacy = tone === 'privacy';
  return (
    <div
      role={isPrivacy ? 'status' : 'alert'}
      className={`flex items-start gap-3 rounded-xl border p-4 text-sm leading-relaxed ${
        isPrivacy
          ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
          : 'border-amber-300 bg-amber-50 text-amber-900'
      }`}
    >
      {isPrivacy ? (
        <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      ) : (
        <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      )}
      <div className="min-w-0 flex-1">
        <p className="break-words">{t(messageKey)}</p>
        {onDismiss && (
          <button
            type="button"
            onClick={onDismiss}
            className="mt-2 rounded-lg px-2 py-1 font-medium underline decoration-dotted hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-700"
          >
            {t('privacy.dismiss')}
          </button>
        )}
      </div>
    </div>
  );
}

export function useDismissablePrivacy(storageKeyPrefix: string) {
  const [dismissed, setDismissed] = useState(() => {
    try {
      return window.localStorage.getItem(`${storageKeyPrefix}-privacy-dismissed`) === '1';
    } catch {
      return false;
    }
  });
  const dismiss = () => {
    setDismissed(true);
    try {
      window.localStorage.setItem(`${storageKeyPrefix}-privacy-dismissed`, '1');
    } catch {
      // Storage unavailable; the banner simply reappears next session.
    }
  };
  return { dismissed, dismiss };
}

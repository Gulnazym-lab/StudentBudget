import { EyeOff, Lock, Mail, MapPin, Trash2 } from 'lucide-react';
import { useI18n } from '../i18n';
import type { Language } from '../types';

interface PrivacyContactProps {
  language: Language;
}

export default function PrivacyContact({ language }: PrivacyContactProps) {
  const { t } = useI18n(language);

  const risks = [
    { icon: EyeOff, text: t('privacy.risk1') },
    { icon: Trash2, text: t('privacy.risk2') },
    { icon: MapPin, text: t('privacy.risk3') },
  ];

  return (
    <section aria-labelledby="privacy-heading" className="space-y-6">
      <h1 id="privacy-heading" className="text-2xl font-bold text-slate-900">
        {t('privacy.title')}
      </h1>

      <div className="max-w-2xl rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
        <h2 className="font-semibold text-emerald-900">{t('privacy.storageHeading')}</h2>
        <p className="mt-2 text-sm leading-relaxed text-emerald-900">{t('privacy.storageText')}</p>
      </div>

      <div className="max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <h2 className="font-semibold text-amber-900">{t('privacy.risksHeading')}</h2>
        <ul className="mt-3 space-y-3">
          {risks.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm leading-relaxed text-amber-900">
              <Icon className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      </div>

      <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2 text-slate-900">
          <Lock className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-semibold">{t('privacy.noSensitiveHeading')}</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{t('privacy.noSensitiveText')}</p>
      </div>

      <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-center gap-2 text-slate-900">
          <Mail className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-semibold">{t('privacy.contactHeading')}</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{t('privacy.contactText')}</p>
      </div>
    </section>
  );
}

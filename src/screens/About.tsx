import { GraduationCap, Info } from 'lucide-react';
import { useI18n } from '../i18n';
import type { Language } from '../types';

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const { t } = useI18n(language);
  return (
    <section aria-labelledby="about-heading" className="space-y-5">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
          <GraduationCap className="h-6 w-6" aria-hidden="true" />
        </span>
        <h1 id="about-heading" className="text-2xl font-bold text-slate-900">
          {t('about.title')}
        </h1>
      </div>

      <p className="max-w-2xl leading-relaxed text-slate-700">{t('about.intro')}</p>
      <p className="max-w-2xl leading-relaxed text-slate-700">{t('about.purpose')}</p>

      <div className="max-w-2xl rounded-2xl border border-sky-200 bg-sky-50 p-5">
        <div className="flex items-center gap-2 text-sky-900">
          <Info className="h-5 w-5" aria-hidden="true" />
          <h2 className="font-semibold">{t('about.disclaimerTitle')}</h2>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-sky-900">{t('about.disclaimer')}</p>
      </div>
    </section>
  );
}

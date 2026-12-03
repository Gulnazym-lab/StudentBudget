import { useCallback, useEffect, useState } from 'react';
import {
  BarChart3,
  LayoutDashboard,
  ListOrdered,
  Lock,
  MoreHorizontal,
  PiggyBank,
  Settings as SettingsIcon,
  Target,
  Wallet,
  X,
} from 'lucide-react';
import Modal from './components/Modal';
import NoticeBanner, { useDismissablePrivacy } from './components/NoticeBanner';
import TransactionForm from './components/TransactionForm';
import { LANGUAGES, setDocumentLanguage, useI18n } from './i18n';
import type { TranslationKey } from './i18n';
import { clearData, loadData, saveData, type StorageErrorKind } from './storage/storageAdapter';
import About from './screens/About';
import Analytics from './screens/Analytics';
import Dashboard from './screens/Dashboard';
import MonthlyBudget from './screens/MonthlyBudget';
import PrivacyContact from './screens/PrivacyContact';
import SavingsGoals from './screens/SavingsGoals';
import Settings from './screens/Settings';
import Transactions from './screens/Transactions';
import {
  createEmptyData,
  type AppData,
  type Budget,
  type Language,
  type SavingsGoal,
  type Transaction,
} from './types';

type Screen =
  | 'dashboard'
  | 'transactions'
  | 'budget'
  | 'goals'
  | 'analytics'
  | 'about'
  | 'privacy'
  | 'settings';

const NAV_ITEMS: { id: Screen; icon: typeof Wallet; key: TranslationKey }[] = [
  { id: 'dashboard', icon: LayoutDashboard, key: 'nav.dashboard' },
  { id: 'transactions', icon: ListOrdered, key: 'nav.transactions' },
  { id: 'budget', icon: Wallet, key: 'nav.budget' },
  { id: 'goals', icon: Target, key: 'nav.goals' },
  { id: 'analytics', icon: BarChart3, key: 'nav.analytics' },
  { id: 'about', icon: PiggyBank, key: 'nav.about' },
  { id: 'privacy', icon: Lock, key: 'nav.privacy' },
  { id: 'settings', icon: SettingsIcon, key: 'nav.settings' },
];

const MOBILE_NAV: Screen[] = ['dashboard', 'transactions', 'goals', 'analytics'];
const PRIVACY_DISMISS_KEY = 'studentbudget';

export default function App() {
  const initialStorage = useState(() => loadData())[0];
  const [data, setData] = useState<AppData>(initialStorage.data);
  const [loadError, setLoadError] = useState<StorageErrorKind | null>(
    initialStorage.error?.kind ?? null
  );
  const [saveError, setSaveError] = useState<StorageErrorKind | null>(null);
  const [screen, setScreen] = useState<Screen>('dashboard');
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Transaction | null>(null);
  const [deleting, setDeleting] = useState<Transaction | null>(null);
  const { dismissed: privacyDismissed, dismiss: dismissPrivacy } =
    useDismissablePrivacy(PRIVACY_DISMISS_KEY);

  const language = data.settings.language;
  const { t } = useI18n(language);

  useEffect(() => {
    setDocumentLanguage(language);
    document.title = t('app.title');
  }, [language, t]);

  const persist = useCallback((next: AppData) => {
    setData(next);
    const result = saveData(next);
    setSaveError(result.ok ? null : (result.error?.kind ?? 'unknown'));
  }, []);

  const navigate = useCallback((next: string) => {
    setScreen(next as Screen);
    setMenuOpen(false);
    setMoreOpen(false);
    window.scrollTo({ top: 0 });
  }, []);

  const openAdd = useCallback(() => {
    setEditing(null);
    setFormOpen(true);
  }, []);

  const openEdit = useCallback((transaction: Transaction) => {
    setEditing(transaction);
    setFormOpen(true);
  }, []);

  const handleSave = (transaction: Transaction) => {
    const exists = data.transactions.some((tx) => tx.id === transaction.id);
    const transactions = exists
      ? data.transactions.map((tx) => (tx.id === transaction.id ? transaction : tx))
      : [...data.transactions, transaction];
    persist({ ...data, transactions });
    setFormOpen(false);
    setEditing(null);
  };

  const handleDeleteConfirmed = () => {
    if (!deleting) return;
    persist({ ...data, transactions: data.transactions.filter((tx) => tx.id !== deleting.id) });
    setDeleting(null);
  };

  const handleSaveBudget = (budget: Budget) => {
    const exists = data.budgets.some((b) => b.id === budget.id);
    const budgets = exists
      ? data.budgets.map((b) => (b.id === budget.id ? budget : b))
      : [...data.budgets, budget];
    persist({ ...data, budgets });
  };

  const handleDeleteBudget = (budget: Budget) => {
    persist({ ...data, budgets: data.budgets.filter((b) => b.id !== budget.id) });
  };

  // FR-10: adding money touches ONLY the goal — transactions and balance are untouched.
  const handleSaveGoal = (goal: SavingsGoal) => {
    const exists = data.goals.some((g) => g.id === goal.id);
    const goals = exists
      ? data.goals.map((g) => (g.id === goal.id ? goal : g))
      : [...data.goals, goal];
    persist({ ...data, goals });
  };

  const handleDeleteGoal = (goal: SavingsGoal) => {
    persist({ ...data, goals: data.goals.filter((g) => g.id !== goal.id) });
  };

  const handleAddMoneyToGoal = (goalId: string, amount: number) => {
    const goals = data.goals.map((g) =>
      g.id === goalId ? { ...g, savedKzt: g.savedKzt + amount } : g
    );
    persist({ ...data, goals });
  };

  const handleLanguageChange = (next: Language) => {
    persist({ ...data, settings: { ...data.settings, language: next } });
  };

  const handleDeleteAll = () => {
    clearData();
    setData(createEmptyData());
    setSaveError(null);
    setLoadError(null);
  };

  const handleStartFresh = () => {
    clearData();
    setData(createEmptyData());
    setLoadError(null);
  };

  const screenProps = { data, language, onNavigate: navigate };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-700 focus:px-4 focus:py-2 focus:text-white"
      >
        {t('nav.menu')}
      </a>

      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => navigate('dashboard')}
            className="flex items-center gap-2 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <Wallet className="h-5 w-5" aria-hidden="true" />
            </span>
            <span className="text-lg font-bold tracking-tight">{t('app.name')}</span>
          </button>

          <nav aria-label={t('nav.menu')} className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map(({ id, key }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => navigate(id)}
                    aria-current={screen === id ? 'page' : undefined}
                    className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                      screen === id
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                    }`}
                  >
                    {t(key)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <label className="sr-only" htmlFor="header-language">
                {t('common.language')}
              </label>
              <select
                id="header-language"
                value={language}
                onChange={(event) => handleLanguageChange(event.target.value as Language)}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-sm font-medium text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
              >
                {LANGUAGES.map(({ code, label }) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={t('nav.openMenu')}
              aria-expanded={menuOpen}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 lg:hidden"
            >
              <MoreHorizontal className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {menuOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 lg:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMenuOpen(false);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t('nav.menu')}
            className="absolute right-0 top-0 h-full w-72 max-w-[85vw] overflow-y-auto bg-white p-5 shadow-xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <span className="font-semibold">{t('nav.menu')}</span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label={t('nav.closeMenu')}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <ul className="space-y-1">
              {NAV_ITEMS.map(({ id, icon: Icon, key }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => navigate(id)}
                    aria-current={screen === id ? 'page' : undefined}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600 ${
                      screen === id
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                    {t(key)}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mt-5 border-t border-slate-200 pt-4">
              <label className="sr-only" htmlFor="drawer-language">
                {t('common.language')}
              </label>
              <select
                id="drawer-language"
                value={language}
                onChange={(event) => handleLanguageChange(event.target.value as Language)}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-600/30"
              >
                {LANGUAGES.map(({ code, label }) => (
                  <option key={code} value={code}>
                    {label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <main id="main-content" className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 sm:pb-12 lg:pb-12">
        <div className="space-y-5">
          {loadError === 'corrupted' && (
            <div role="alert" className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <p>{t('storage.corrupted')}</p>
              <button
                type="button"
                onClick={handleStartFresh}
                className="mt-2 rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-amber-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
              >
                {t('storage.startFresh')}
              </button>
            </div>
          )}
          {loadError === 'unavailable' && (
            <NoticeBanner messageKey="storage.unavailable" tone="warning" language={language} />
          )}
          {saveError === 'quota' && (
            <NoticeBanner messageKey="storage.quota" tone="warning" language={language} />
          )}
          {saveError === 'unknown' && (
            <NoticeBanner messageKey="storage.saveFailed" tone="warning" language={language} />
          )}
          {!privacyDismissed && (
            <NoticeBanner
              messageKey="privacy.banner"
              tone="privacy"
              onDismiss={dismissPrivacy}
              language={language}
            />
          )}
        </div>

        <div className="mt-6">
          {screen === 'dashboard' && (
            <Dashboard
              {...screenProps}
              onAdd={openAdd}
              onEdit={openEdit}
              onDelete={setDeleting}
            />
          )}
          {screen === 'transactions' && (
            <Transactions
              transactions={data.transactions}
              language={language}
              onAdd={openAdd}
              onEdit={openEdit}
              onDelete={setDeleting}
            />
          )}
          {screen === 'budget' && (
            <MonthlyBudget
              transactions={data.transactions}
              budgets={data.budgets}
              language={language}
              onSaveBudget={handleSaveBudget}
              onDeleteBudget={handleDeleteBudget}
            />
          )}
          {screen === 'goals' && (
            <SavingsGoals
              goals={data.goals}
              language={language}
              onSaveGoal={handleSaveGoal}
              onDeleteGoal={handleDeleteGoal}
              onAddMoney={handleAddMoneyToGoal}
            />
          )}
          {screen === 'analytics' && <Analytics transactions={data.transactions} language={language} />}
          {screen === 'about' && <About language={language} />}
          {screen === 'privacy' && <PrivacyContact language={language} />}
          {screen === 'settings' && (
            <Settings
              data={data}
              language={language}
              onLanguageChange={handleLanguageChange}
              onDeleteAll={handleDeleteAll}
            />
          )}
        </div>
      </main>

      {/* Mobile bottom navigation */}
      <nav
        aria-label={t('nav.menu')}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        <ul className="grid grid-cols-5">
          {MOBILE_NAV.map((id) => {
            const item = NAV_ITEMS.find((navItem) => navItem.id === id);
            if (!item) return null;
            const Icon = item.icon;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => navigate(id)}
                  aria-current={screen === id ? 'page' : undefined}
                  className={`flex w-full flex-col items-center gap-1 py-2.5 text-[11px] font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-600 ${
                    screen === id ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                  {t(item.key)}
                </button>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setMoreOpen(true)}
              aria-expanded={moreOpen}
              className="flex w-full flex-col items-center gap-1 py-2.5 text-[11px] font-medium text-slate-500 hover:text-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-emerald-600"
            >
              <MoreHorizontal className="h-5 w-5" aria-hidden="true" />
              {t('nav.menu')}
            </button>
          </li>
        </ul>
      </nav>

      {/* Mobile "more" sheet */}
      <Modal open={moreOpen} onClose={() => setMoreOpen(false)} title={t('nav.menu')} language={language}>
        <ul className="space-y-1">
          {NAV_ITEMS.filter(({ id }) => !MOBILE_NAV.includes(id)).map(({ id, icon: Icon, key }) => (
            <li key={id}>
              <button
                type="button"
                onClick={() => navigate(id)}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-emerald-600"
              >
                <Icon className="h-5 w-5" aria-hidden="true" />
                {t(key)}
              </button>
            </li>
          ))}
        </ul>
      </Modal>

      {/* Add / edit transaction */}
      <Modal
        open={formOpen}
        onClose={() => {
          setFormOpen(false);
          setEditing(null);
        }}
        title={editing ? t('transactions.edit') : t('transactions.add')}
        language={language}
      >
        <TransactionForm
          language={language}
          editing={editing}
          onSave={handleSave}
          onCancel={() => {
            setFormOpen(false);
            setEditing(null);
          }}
        />
      </Modal>

      {/* Delete confirmation */}
      <Modal
        open={deleting !== null}
        onClose={() => setDeleting(null)}
        title={t('common.delete')}
        language={language}
      >
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-slate-700">{t('transactions.deleteConfirm')}</p>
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
              onClick={handleDeleteConfirmed}
              className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
            >
              {t('common.delete')}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

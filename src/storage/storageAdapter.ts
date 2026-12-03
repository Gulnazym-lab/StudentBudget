import { AppData, Budget, CATEGORIES, createEmptyData, MAX_AMOUNT, SavingsGoal } from '../types';

const STORAGE_KEY = 'studentbudget-data-v1';
const SCHEMA_VERSION = 1;

export type StorageAvailability = 'available' | 'unavailable';

export type StorageErrorKind = 'unavailable' | 'quota' | 'corrupted' | 'unknown';

export interface LoadResult {
  data: AppData;
  error?: { kind: StorageErrorKind; message: string };
}

export interface SaveResult {
  ok: boolean;
  error?: { kind: StorageErrorKind; message: string };
}

export function isLocalStorageAvailable(): boolean {
  try {
    const probeKey = `${STORAGE_KEY}-probe`;
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return true;
  } catch {
    return false;
  }
}

function isValidBudget(value: unknown): value is Budget {
  if (value === null || typeof value !== 'object') return false;
  const b = value as Record<string, unknown>;
  return (
    typeof b.id === 'string' &&
    typeof b.category === 'string' &&
    (CATEGORIES as string[]).includes(b.category) &&
    typeof b.month === 'string' &&
    /^\d{4}-\d{2}$/.test(b.month) &&
    typeof b.limitKzt === 'number' &&
    Number.isInteger(b.limitKzt) &&
    b.limitKzt >= 1 &&
    b.limitKzt <= MAX_AMOUNT
  );
}

// Goals are independent planning records (FR-10): they never reference
// transactions, and loading never merges them with transaction data.
function isValidGoal(value: unknown): value is SavingsGoal {
  if (value === null || typeof value !== 'object') return false;
  const g = value as Record<string, unknown>;
  return (
    typeof g.id === 'string' &&
    typeof g.name === 'string' &&
    g.name.trim().length >= 1 &&
    g.name.length <= 50 &&
    typeof g.targetKzt === 'number' &&
    Number.isInteger(g.targetKzt) &&
    g.targetKzt >= 1 &&
    g.targetKzt <= MAX_AMOUNT &&
    typeof g.savedKzt === 'number' &&
    Number.isInteger(g.savedKzt) &&
    g.savedKzt >= 0 &&
    (g.deadline === null ||
      (typeof g.deadline === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(g.deadline)))
  );
}

function safelyParse(raw: string): { ok: true; data: AppData } | { ok: false } {
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed === null || typeof parsed !== 'object') return { ok: false };
    const obj = parsed as Record<string, unknown>;
    if (!Array.isArray(obj.transactions)) return { ok: false };
    const settings = (obj.settings ?? {}) as Record<string, unknown>;
    const language = settings.language === 'ru' || settings.language === 'kk' ? settings.language : 'en';
    const budgets = Array.isArray(obj.budgets) ? obj.budgets.filter(isValidBudget) : [];
    const goals = Array.isArray(obj.goals) ? obj.goals.filter(isValidGoal) : [];
    return {
      ok: true,
      data: {
        schemaVersion: SCHEMA_VERSION,
        transactions: obj.transactions as AppData['transactions'],
        budgets,
        goals,
        settings: { language },
      },
    };
  } catch {
    return { ok: false };
  }
}

export function loadData(): LoadResult {
  if (!isLocalStorageAvailable()) {
    return {
      data: createEmptyData(),
      error: {
        kind: 'unavailable',
        message: 'storage.unavailable',
      },
    };
  }
  let raw: string | null = null;
  try {
    raw = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return {
      data: createEmptyData(),
      error: { kind: 'unavailable', message: 'storage.unavailable' },
    };
  }
  if (raw === null) {
    return { data: createEmptyData() };
  }
  const parsed = safelyParse(raw);
  if (!parsed.ok) {
    return {
      data: createEmptyData(),
      error: { kind: 'corrupted', message: 'storage.corrupted' },
    };
  }
  return { data: parsed.data };
}

export function saveData(data: AppData): SaveResult {
  if (!isLocalStorageAvailable()) {
    return { ok: false, error: { kind: 'unavailable', message: 'storage.unavailable' } };
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return { ok: true };
  } catch (err) {
    const isQuota =
      err instanceof DOMException &&
      (err.name === 'QuotaExceededError' || err.name === 'NS_ERROR_DOM_QUOTA_REACHED');
    return {
      ok: false,
      error: isQuota
        ? { kind: 'quota', message: 'storage.quota' }
        : { kind: 'unknown', message: 'storage.saveFailed' },
    };
  }
}

export function clearData(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Nothing to clean up if storage is inaccessible; callers handle unavailability separately.
  }
}

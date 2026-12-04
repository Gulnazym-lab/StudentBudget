import type { Language } from '../types';

const en = {
  // App / navigation
  'app.name': 'StudentBudget',
  'app.title': 'StudentBudget — Student Finance Tracker',
  'nav.dashboard': 'Dashboard',
  'nav.transactions': 'Transactions',
  'nav.budget': 'Monthly Budget',
  'nav.goals': 'Savings Goals',
  'nav.analytics': 'Analytics',
  'nav.about': 'About',
  'nav.privacy': 'Privacy & Contact',
  'nav.settings': 'Settings',
  'nav.menu': 'Menu',
  'nav.openMenu': 'Open navigation menu',
  'nav.closeMenu': 'Close navigation menu',

  // Common
  'common.save': 'Save',
  'common.cancel': 'Cancel',
  'common.edit': 'Edit',
  'common.delete': 'Delete',
  'common.close': 'Close',
  'common.reset': 'Reset',
  'common.add': 'Add',
  'common.kzt': 'KZT',
  'common.language': 'Language',
  'common.languageName': 'English',

  // Privacy banner
  'privacy.banner':
    'All data is stored only in this browser on this device. Anyone who uses this browser can see this data, and clearing browser data will delete it. Records stay in the browser where you entered them — another browser or device will not show or delete them.',
  'privacy.dismiss': 'Dismiss privacy notice',

  // Storage warnings
  'storage.unavailable':
    'Storage is blocked in this browser, so your data will not be saved after you close this page. The app still works for this session.',
  'storage.quota':
    'Storage is full — the latest change could not be saved. Your previously saved data is still shown.',
  'storage.corrupted':
    'Saved data could not be read (it may be corrupted). You can start fresh, which permanently removes the unreadable data.',
  'storage.startFresh': 'Start fresh',
  'storage.saveFailed': 'Could not save your data. Please try again.',

  // Dashboard
  'dashboard.title': 'Dashboard',
  'dashboard.balance': 'Current balance',
  'dashboard.income': 'Income this month',
  'dashboard.expenses': 'Expenses this month',
  'dashboard.addTransaction': 'Add transaction',
  'dashboard.recent': 'Recent transactions',
  'dashboard.recentEmpty': 'No transactions yet. Add your first one.',
  'dashboard.goToTransactions': 'Go to Transactions',
  'dashboard.totalIncome': 'Total income',
  'dashboard.totalExpenses': 'Total expenses',

  // Transactions
  'transactions.title': 'Transactions',
  'transactions.add': 'Add transaction',
  'transactions.edit': 'Edit transaction',
  'transactions.empty': 'No transactions yet. Add your first one.',
  'transactions.emptyFiltered': 'No transactions match the current filters.',
  'transactions.deleteConfirm': 'Delete this transaction? This cannot be undone.',
  'transactions.count': '{count} transaction(s)',

  // Transaction form
  'form.type': 'Type',
  'form.typeIncome': 'Income',
  'form.typeExpense': 'Expense',
  'form.amount': 'Amount (KZT)',
  'form.amountPlaceholder': 'e.g. 25000',
  'form.date': 'Date',
  'form.category': 'Category',
  'form.source': 'Income source',
  'form.note': 'Note (optional)',
  'form.notePlaceholder': 'e.g. Cafeteria lunch',
  'form.choose': 'Choose…',
  'form.errorAmountRequired': 'Enter an amount.',
  'form.errorAmountInteger': 'The amount must be a whole number (no decimals).',
  'form.errorAmountPositive': 'The amount must be greater than zero.',
  'form.errorAmountTooLarge': 'The amount must not exceed 100 000 000 KZT.',
  'form.errorDateRequired': 'Choose a date.',
  'form.errorCategoryRequired': 'Choose a category for the expense.',
  'form.errorSourceRequired': 'Choose an income source.',
  'form.errorNoteTooLong': 'The note must be 200 characters or fewer.',

  // Budget (FR-08, FR-09, FR-18)
  'budget.title': 'Monthly budget',
  'budget.month': 'Budget month',
  'budget.add': 'Add budget',
  'budget.edit': 'Edit budget',
  'budget.empty': 'No budgets for this month yet. Set a limit for a category to start tracking.',
  'budget.limit': 'Monthly limit (KZT)',
  'budget.spent': 'Spent',
  'budget.remaining': 'Remaining',
  'budget.overBy': 'Over by',
  'budget.limitLabel': 'Limit',
  'budget.statusOk': 'On track',
  'budget.statusWarning': 'Close to the limit',
  'budget.statusOver': 'Limit exceeded',
  'budget.deleteConfirm': 'Delete this budget limit? This cannot be undone.',
  'budget.noSpending': 'No expenses recorded in this category for the selected month.',
  'budget.errorCategoryRequired': 'Choose a category.',
  'budget.errorLimitRequired': 'Enter a limit.',
  'budget.errorLimitInteger': 'The limit must be a whole number (no decimals).',
  'budget.errorLimitPositive': 'The limit must be greater than zero.',
  'budget.errorLimitTooLarge': 'The limit must not exceed 100 000 000 KZT.',
  'budget.errorDuplicate': 'A budget for this category and month already exists.',
  'budget.percentUsed': '{percent}% used',

  // Filters (FR-14)
  'filters.typeAll': 'Type: all',
  'filters.categoryAll': 'Category: all',
  'filters.from': 'From',
  'filters.to': 'To',
  'filters.dateRange': 'Date range',
  'filters.reset': 'Reset filters',
  'filters.apply': 'Apply',

  // Savings goals (FR-10, FR-11)
  'goals.title': 'Savings goals',
  'goals.add': 'New goal',
  'goals.edit': 'Edit goal',
  'goals.empty': 'No goals yet. Create your first goal to start saving with a plan.',
  'goals.name': 'Goal name',
  'goals.namePlaceholder': 'e.g. New laptop',
  'goals.target': 'Target amount (KZT)',
  'goals.saved': 'Saved',
  'goals.savedInitial': 'Already saved (optional)',
  'goals.deadline': 'Deadline (optional)',
  'goals.progress': '{percent}%',
  'goals.remaining': 'Remaining to save',
  'goals.complete': 'Goal reached',
  'goals.addMoney': 'Add money',
  'goals.addMoneyTitle': 'Add money to goal',
  'goals.addMoneyAmount': 'Amount to add (KZT)',
  'goals.goalNote': 'Goals are a plan only. Adding money to a goal does not change your balance.',
  'goals.deleteConfirm': 'Delete this goal? This cannot be undone.',
  'goals.deadlineBy': 'by {date}',
  'goals.errorNameRequired': 'Enter a goal name.',
  'goals.errorNameTooLong': 'The name must be 50 characters or fewer.',
  'goals.errorTargetRequired': 'Enter a target amount.',
  'goals.errorTargetInteger': 'The target must be a whole number (no decimals).',
  'goals.errorTargetPositive': 'The target must be greater than zero.',
  'goals.errorTargetTooLarge': 'The target must not exceed 100 000 000 KZT.',
  'goals.errorSavedInvalid': 'The saved amount must be a whole number of zero or more.',
  'goals.errorSavedTooLarge': 'The saved amount must not exceed 100 000 000 KZT.',
  'goals.errorDeadlineInvalid': 'Enter a valid date.',
  'goals.errorAmountToAdd': 'Enter a whole amount in KZT greater than zero.',

  // Analytics (FR-12, FR-13)
  'analytics.title': 'Analytics',
  'analytics.incomeExpenseChart': 'Income and expenses by month',
  'analytics.incomeExpenseHint': 'Last 12 months, including the current month.',
  'analytics.categoryChart': 'Expenses by category',
  'analytics.categoryMonth': 'Month',
  'analytics.legendIncome': 'Income',
  'analytics.legendExpenses': 'Expenses',
  'analytics.viewAsTable': 'View as table',
  'analytics.viewAsChart': 'View as chart',
  'analytics.tableIncome': 'Income (KZT)',
  'analytics.tableExpenses': 'Expenses (KZT)',
  'analytics.tableCategory': 'Category',
  'analytics.tableShare': 'Share',
  'analytics.emptyMonthly': 'No transactions recorded in the last 12 months yet. Add transactions to see this chart.',
  'analytics.emptyCategory': 'No expenses recorded in the selected month yet.',
  'analytics.chartSummary': 'Chart data in short: {summary}',
  'analytics.totalExpenses': 'Total expenses',

  // Categories
  'category.food': 'Food',
  'category.transport': 'Transport',
  'category.education': 'Education',
  'category.housing': 'Housing',
  'category.entertainment': 'Entertainment',

  // Income sources
  'source.scholarship': 'Scholarship',
  'source.salary': 'Salary',
  'source.other': 'Other',

  // About
  'about.title': 'About',
  'about.intro':
    'StudentBudget is an educational budgeting tool created by students for a university software engineering course.',
  'about.purpose':
    'It helps you track your own money. It is not connected to any bank.',
  'about.disclaimerTitle': 'Financial disclaimer',
  'about.disclaimer':
    'StudentBudget is an educational budgeting tool. It helps you record and organize your own money. It does not provide professional financial advice and is not a substitute for advice from a qualified financial specialist.',

  // Privacy & Contact
  'privacy.title': 'Privacy and contact',
  'privacy.storageHeading': 'Where your data lives',
  'privacy.storageText':
    'StudentBudget does not send your data anywhere. Your records stay in this browser. Your records stay in the browser where you entered them: opening StudentBudget in another browser or on another device will not show them and will not delete them.',
  'privacy.risksHeading': 'Risks you should know about',
  'privacy.risk1': 'Anyone who uses this browser can see your data.',
  'privacy.risk2': 'Clearing your browser data will delete your records permanently.',
  'privacy.risk3':
    'If storage is blocked or full, the app warns you — data may not be saved.',
  'privacy.noSensitiveHeading': 'What we never collect',
  'privacy.noSensitiveText':
    'We never ask for bank card numbers, banking credentials, passwords, or identity documents, and your financial data is never sent to any server.',
  'privacy.contactHeading': 'Contact',
  'privacy.contactText':
    'Questions about this project? Once confirmed, questions can be forwarded through our course instructor’s official university contact, or filed in our project repository issue tracker when it is created. We do not publish personal email addresses.',

  // Settings
  'settings.title': 'Settings',
  'settings.languageHeading': 'Language',
  'settings.languageHint':
    'The interface switches immediately. Your choice is remembered in this browser.',
  'settings.dangerHeading': 'Danger zone',
  'settings.deleteAll': 'Delete all data',
  'settings.deleteAllConfirmTitle': 'Delete all data?',
  'settings.deleteAllConfirmText':
    'This permanently removes all transactions, budgets, and goals stored in this browser. This cannot be undone.',
  'settings.deleteAllPrompt': 'Type DELETE to remove all data permanently.',
  'settings.deleteAllPlaceholder': 'Type DELETE',
  'settings.deleteAllButton': 'Delete everything',
  'settings.deleteAllMismatch': 'Type DELETE (in capital letters) to enable deletion.',
  'settings.deleted': 'All data has been deleted.',
  'settings.aboutData': 'Your data',
  'settings.dataSummary': '{count} transaction(s) stored in this browser.',
};

export type TranslationKey = keyof typeof en;

export const EN: Language = 'en';
export default en;

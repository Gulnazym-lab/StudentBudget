import type { Language } from '../types';

const ru = {
  // App / navigation
  'app.name': 'StudentBudget',
  'app.title': 'StudentBudget — учёт финансов студента',
  'nav.dashboard': 'Главная',
  'nav.transactions': 'Операции',
  'nav.budget': 'Месячный бюджет',
  'nav.goals': 'Цели накоплений',
  'nav.analytics': 'Аналитика',
  'nav.about': 'О проекте',
  'nav.privacy': 'Конфиденциальность',
  'nav.settings': 'Настройки',
  'nav.menu': 'Меню',
  'nav.openMenu': 'Открыть меню навигации',
  'nav.closeMenu': 'Закрыть меню навигации',

  // Common
  'common.save': 'Сохранить',
  'common.cancel': 'Отмена',
  'common.edit': 'Изменить',
  'common.delete': 'Удалить',
  'common.close': 'Закрыть',
  'common.reset': 'Сбросить',
  'common.add': 'Добавить',
  'common.kzt': 'KZT',
  'common.language': 'Язык',
  'common.languageName': 'Русский',

  // Privacy banner
  'privacy.banner':
    'Все данные хранятся только в этом браузере на этом устройстве. Любой, кто пользуется этим браузером, может увидеть эти данные, а очистка данных браузера удалит их. Записи остаются в том браузере, где вы их ввели: другой браузер или устройство не покажет и не удалит их.',
  'privacy.dismiss': 'Скрыть уведомление о конфиденциальности',

  // Storage warnings
  'storage.unavailable':
    'Хранилище заблокировано в этом браузере, поэтому данные не сохранятся после закрытия страницы. Приложение работает только в текущем сеансе.',
  'storage.quota':
    'Хранилище заполнено — последнее изменение не сохранено. Ранее сохранённые данные по-прежнему показаны.',
  'storage.corrupted':
    'Сохранённые данные не удалось прочитать (возможно, они повреждены). Можно начать заново — это безвозвратно удалит нечитаемые данные.',
  'storage.startFresh': 'Начать заново',
  'storage.saveFailed': 'Не удалось сохранить данные. Попробуйте ещё раз.',

  // Dashboard
  'dashboard.title': 'Главная',
  'dashboard.balance': 'Текущий баланс',
  'dashboard.income': 'Доходы за месяц',
  'dashboard.expenses': 'Расходы за месяц',
  'dashboard.addTransaction': 'Добавить операцию',
  'dashboard.recent': 'Последние операции',
  'dashboard.recentEmpty': 'Операций пока нет. Добавьте первую.',
  'dashboard.goToTransactions': 'Перейти к операциям',
  'dashboard.totalIncome': 'Всего доходов',
  'dashboard.totalExpenses': 'Всего расходов',

  // Transactions
  'transactions.title': 'Операции',
  'transactions.add': 'Добавить операцию',
  'transactions.edit': 'Изменить операцию',
  'transactions.empty': 'Операций пока нет. Добавьте первую.',
  'transactions.emptyFiltered': 'Нет операций, соответствующих фильтрам.',
  'transactions.deleteConfirm': 'Удалить эту операцию? Действие нельзя отменить.',
  'transactions.count': 'Операций: {count}',

  // Transaction form
  'form.type': 'Тип',
  'form.typeIncome': 'Доход',
  'form.typeExpense': 'Расход',
  'form.amount': 'Сумма (KZT)',
  'form.amountPlaceholder': 'например, 25000',
  'form.date': 'Дата',
  'form.category': 'Категория',
  'form.source': 'Источник дохода',
  'form.note': 'Заметка (необязательно)',
  'form.notePlaceholder': 'например, Обед в столовой',
  'form.choose': 'Выберите…',
  'form.errorAmountRequired': 'Введите сумму.',
  'form.errorAmountInteger': 'Сумма должна быть целым числом (без дробной части).',
  'form.errorAmountPositive': 'Сумма должна быть больше нуля.',
  'form.errorAmountTooLarge': 'Сумма не должна превышать 100 000 000 KZT.',
  'form.errorDateRequired': 'Выберите дату.',
  'form.errorCategoryRequired': 'Выберите категорию расхода.',
  'form.errorSourceRequired': 'Выберите источник дохода.',
  'form.errorNoteTooLong': 'Заметка должна содержать не более 200 символов.',

  // Budget (FR-08, FR-09, FR-18)
  'budget.title': 'Месячный бюджет',
  'budget.month': 'Месяц бюджета',
  'budget.add': 'Добавить лимит',
  'budget.edit': 'Изменить лимит',
  'budget.empty': 'Лимитов на этот месяц пока нет. Задайте лимит для категории, чтобы начать отслеживание.',
  'budget.limit': 'Месячный лимит (KZT)',
  'budget.spent': 'Потрачено',
  'budget.remaining': 'Осталось',
  'budget.overBy': 'Превышение на',
  'budget.limitLabel': 'Лимит',
  'budget.statusOk': 'В норме',
  'budget.statusWarning': 'Близко к лимиту',
  'budget.statusOver': 'Лимит превышен',
  'budget.deleteConfirm': 'Удалить этот лимит? Действие нельзя отменить.',
  'budget.noSpending': 'В этой категории за выбранный месяц расходов нет.',
  'budget.errorCategoryRequired': 'Выберите категорию.',
  'budget.errorLimitRequired': 'Введите лимит.',
  'budget.errorLimitInteger': 'Лимит должен быть целым числом (без дробной части).',
  'budget.errorLimitPositive': 'Лимит должен быть больше нуля.',
  'budget.errorLimitTooLarge': 'Лимит не должен превышать 100 000 000 KZT.',
  'budget.errorDuplicate': 'Лимит для этой категории и месяца уже существует.',
  'budget.percentUsed': 'Использовано {percent}%',

  // Filters (FR-14)
  'filters.typeAll': 'Тип: все',
  'filters.categoryAll': 'Категория: все',
  'filters.from': 'С',
  'filters.to': 'По',
  'filters.dateRange': 'Диапазон дат',
  'filters.reset': 'Сбросить фильтры',
  'filters.apply': 'Применить',

  // Savings goals (FR-10, FR-11)
  'goals.title': 'Цели накоплений',
  'goals.add': 'Новая цель',
  'goals.edit': 'Изменить цель',
  'goals.empty': 'Целей пока нет. Создайте первую цель, чтобы начать накопления по плану.',
  'goals.name': 'Название цели',
  'goals.namePlaceholder': 'например, Новый ноутбук',
  'goals.target': 'Целевая сумма (KZT)',
  'goals.saved': 'Накоплено',
  'goals.savedInitial': 'Уже накоплено (необязательно)',
  'goals.deadline': 'Срок (необязательно)',
  'goals.progress': '{percent}%',
  'goals.remaining': 'Осталось накопить',
  'goals.complete': 'Цель достигнута',
  'goals.addMoney': 'Пополнить',
  'goals.addMoneyTitle': 'Пополнить цель',
  'goals.addMoneyAmount': 'Сумма пополнения (KZT)',
  'goals.goalNote': 'Цели — это только план. Пополнение цели не меняет ваш баланс.',
  'goals.deleteConfirm': 'Удалить эту цель? Действие нельзя отменить.',
  'goals.deadlineBy': 'до {date}',
  'goals.errorNameRequired': 'Введите название цели.',
  'goals.errorNameTooLong': 'Название должно содержать не более 50 символов.',
  'goals.errorTargetRequired': 'Введите целевую сумму.',
  'goals.errorTargetInteger': 'Цель должна быть целым числом (без дробной части).',
  'goals.errorTargetPositive': 'Цель должна быть больше нуля.',
  'goals.errorTargetTooLarge': 'Цель не должна превышать 100 000 000 KZT.',
  'goals.errorSavedInvalid': 'Накопленная сумма должна быть целым числом не меньше нуля.',
  'goals.errorSavedTooLarge': 'Накопленная сумма не должна превышать 100 000 000 KZT.',
  'goals.errorDeadlineInvalid': 'Введите корректную дату.',
  'goals.errorAmountToAdd': 'Введите целую сумму в тенге больше нуля.',

  // Analytics (FR-12, FR-13)
  'analytics.title': 'Аналитика',
  'analytics.incomeExpenseChart': 'Доходы и расходы по месяцам',
  'analytics.incomeExpenseHint': 'Последние 12 месяцев, включая текущий.',
  'analytics.categoryChart': 'Расходы по категориям',
  'analytics.categoryMonth': 'Месяц',
  'analytics.legendIncome': 'Доходы',
  'analytics.legendExpenses': 'Расходы',
  'analytics.viewAsTable': 'Посмотреть в виде таблицы',
  'analytics.viewAsChart': 'Посмотреть в виде диаграммы',
  'analytics.tableIncome': 'Доходы (KZT)',
  'analytics.tableExpenses': 'Расходы (KZT)',
  'analytics.tableCategory': 'Категория',
  'analytics.tableShare': 'Доля',
  'analytics.emptyMonthly': 'За последние 12 месяцев операций нет. Добавьте операции, чтобы увидеть график.',
  'analytics.emptyCategory': 'За выбранный месяц расходов нет.',
  'analytics.chartSummary': 'Данные графика кратко: {summary}',
  'analytics.totalExpenses': 'Всего расходов',
  'category.food': 'Еда',
  'category.transport': 'Транспорт',
  'category.education': 'Образование',
  'category.housing': 'Жильё',
  'category.entertainment': 'Развлечения',

  // Income sources
  'source.scholarship': 'Стипендия',
  'source.salary': 'Зарплата',
  'source.other': 'Другое',

  // About
  'about.title': 'О проекте',
  'about.intro':
    'StudentBudget — это учебное приложение для планирования бюджета, созданное студентами в рамках университетского курса программной инженерии.',
  'about.purpose': 'Он помогает учитывать ваши личные деньги. Он не связан ни с каким банком.',
  'about.disclaimerTitle': 'Финансовый отказ от ответственности',
  'about.disclaimer':
    'StudentBudget — учебное приложение для ведения бюджета. Оно помогает записывать и упорядочивать ваши личные деньги. Оно не предоставляет профессиональных финансовых советов и не заменяет консультацию квалифицированного финансового специалиста.',

  // Privacy & Contact
  'privacy.title': 'Конфиденциальность и связь',
  'privacy.storageHeading': 'Где живут ваши данные',
  'privacy.storageText':
    'StudentBudget никуда не отправляет ваши данные. Ваши записи остаются в этом браузере. Записи остаются в том браузере, где вы их ввели: открытие StudentBudget в другом браузере или на другом устройстве не покажет и не удалит их.',
  'privacy.risksHeading': 'Риски, о которых стоит знать',
  'privacy.risk1': 'Любой, кто пользуется этим браузером, может увидеть ваши данные.',
  'privacy.risk2': 'Очистка данных браузера безвозвратно удалит ваши записи.',
  'privacy.risk3':
    'Если хранилище заблокировано или заполнено, приложение предупредит вас — данные могут не сохраниться.',
  'privacy.noSensitiveHeading': 'Что мы никогда не собираем',
  'privacy.noSensitiveText':
    'Мы никогда не запрашиваем номера банковских карт, банковские учетные данные, пароли или документы, а ваши финансовые данные никогда не отправляются на сервер.',
  'privacy.contactHeading': 'Связь',
  'privacy.contactText':
    'Есть вопросы о проекте? После подтверждения вопросы можно направить через официальный университетский контакт нашего преподавателя или оставить в трекере задач репозитория проекта, когда он будет создан. Мы не публикуем личные адреса электронной почты.',

  // Settings
  'settings.title': 'Настройки',
  'settings.languageHeading': 'Язык',
  'settings.languageHint':
    'Интерфейс переключается сразу. Ваш выбор запоминается в этом браузере.',
  'settings.dangerHeading': 'Опасная зона',
  'settings.deleteAll': 'Удалить все данные',
  'settings.deleteAllConfirmTitle': 'Удалить все данные?',
  'settings.deleteAllConfirmText':
    'Это безвозвратно удалит все операции, лимиты и цели, сохранённые в этом браузере. Действие нельзя отменить.',
  'settings.deleteAllPrompt': 'Введите DELETE, чтобы удалить все данные безвозвратно.',
  'settings.deleteAllPlaceholder': 'Введите DELETE',
  'settings.deleteAllButton': 'Удалить всё',
  'settings.deleteAllMismatch': 'Введите DELETE (заглавными буквами), чтобы активировать удаление.',
  'settings.deleted': 'Все данные удалены.',
  'settings.aboutData': 'Ваши данные',
  'settings.dataSummary': 'Операций в этом браузере: {count}.',
};

export type RuTranslationKey = keyof typeof ru;
export const RU: Language = 'ru';
export default ru;

import type { Language } from '../types';

const kk = {
  // App / navigation
  'app.name': 'StudentBudget',
  'app.title': 'StudentBudget — студент қаржысын есепке алу',
  'nav.dashboard': 'Басты бет',
  'nav.transactions': 'Операциялар',
  'nav.budget': 'Айлық бюджет',
  'nav.goals': 'Жинау мақсаттары',
  'nav.analytics': 'Аналитика',
  'nav.about': 'Жоба туралы',
  'nav.privacy': 'Құпиялық',
  'nav.settings': 'Параметрлер',
  'nav.menu': 'Мәзір',
  'nav.openMenu': 'Навигация мәзірін ашу',
  'nav.closeMenu': 'Навигация мәзірін жабу',

  // Common
  'common.save': 'Сақтау',
  'common.cancel': 'Болдырмау',
  'common.edit': 'Өзгерту',
  'common.delete': 'Жою',
  'common.close': 'Жабу',
  'common.reset': 'Қалпына келтіру',
  'common.add': 'Қосу',
  'common.kzt': 'KZT',
  'common.language': 'Тіл',
  'common.languageName': 'Қазақша',

  // Privacy banner
  'privacy.banner':
    'Барлық деректер тек осы құрылғыдағы осы браузерде сақталады. Осы браузерді пайдаланатын кез келген адам оны көре алады, ал браузер деректерін тазарту оны жояды. Жазбалар оларды енгізген браузерде қалады: басқа браузер немесе құрылғы оларды көрсетпейді және жоймайды.',
  'privacy.dismiss': 'Құпиялық хабарламасын жасыру',

  // Storage warnings
  'storage.unavailable':
    'Осы браузерде сақтау орны блокталған, сондықтан бет жабылғаннан кейін деректер сақталмайды. Қосымша тек ағымдағы сеанста жұмыс істейді.',
  'storage.quota':
    'Сақтау орны толды — соңғы өзгеріс сақталмады. Бұрын сақталған деректер әлі көрсетілуде.',
  'storage.corrupted':
    'Сақталған деректерді оқу мүмкін болмады (бүлінген болуы мүмкін). Қайтадан бастауға болады — бұл оқылмайтын деректерді біржолата жояды.',
  'storage.startFresh': 'Қайтадан бастау',
  'storage.saveFailed': 'Деректерді сақтау мүмкін болмады. Қайталап көріңіз.',

  // Dashboard
  'dashboard.title': 'Басты бет',
  'dashboard.balance': 'Ағымдағы баланс',
  'dashboard.income': 'Айдағы табыс',
  'dashboard.expenses': 'Айдағы шығыс',
  'dashboard.addTransaction': 'Операция қосу',
  'dashboard.recent': 'Соңғы операциялар',
  'dashboard.recentEmpty': 'Операциялар әлі жоқ. Алғашқысын қосыңыз.',
  'dashboard.goToTransactions': 'Операцияларға өту',
  'dashboard.totalIncome': 'Барлық табыс',
  'dashboard.totalExpenses': 'Барлық шығыс',

  // Transactions
  'transactions.title': 'Операциялар',
  'transactions.add': 'Операция қосу',
  'transactions.edit': 'Операцияны өзгерту',
  'transactions.empty': 'Операциялар әлі жоқ. Алғашқысын қосыңыз.',
  'transactions.emptyFiltered': 'Сүзгілерге сәйкес операциялар жоқ.',
  'transactions.deleteConfirm': 'Бұл операцияны жою керек пе? Әрекетті болдырмауға болмайды.',
  'transactions.count': 'Операциялар саны: {count}',

  // Transaction form
  'form.type': 'Түрі',
  'form.typeIncome': 'Табыс',
  'form.typeExpense': 'Шығыс',
  'form.amount': 'Сома (KZT)',
  'form.amountPlaceholder': 'мысалы, 25000',
  'form.date': 'Күні',
  'form.category': 'Санат',
  'form.source': 'Табыс көзі',
  'form.note': 'Ескертпе (міндетті емес)',
  'form.notePlaceholder': 'мысалы, Асханадағы түскі ас',
  'form.choose': 'Таңдаңыз…',
  'form.errorAmountRequired': 'Соманы енгізіңіз.',
  'form.errorAmountInteger': 'Сома бүтін сан болуы керек (үлесті емес).',
  'form.errorAmountPositive': 'Сома нөлден үлкен болуы керек.',
  'form.errorAmountTooLarge': 'Сома 100 000 000 KZT аспауы керек.',
  'form.errorDateRequired': 'Күнді таңдаңыз.',
  'form.errorCategoryRequired': 'Шығыс санатын таңдаңыз.',
  'form.errorSourceRequired': 'Табыс көзін таңдаңыз.',
  'form.errorNoteTooLong': 'Ескертпе 200 таңбадан аспауы керек.',

  // Budget (FR-08, FR-09, FR-18)
  'budget.title': 'Айлық бюджет',
  'budget.month': 'Бюджет айы',
  'budget.add': 'Шектеу қосу',
  'budget.edit': 'Шектеуді өзгерту',
  'budget.empty': 'Бұл айға шектеулер әлі жоқ. Қадағалауды бастау үшін санатқа шектеу қойыңыз.',
  'budget.limit': 'Айлық шектеу (KZT)',
  'budget.spent': 'Жұмсалды',
  'budget.remaining': 'Қалды',
  'budget.overBy': 'Асу сомасы',
  'budget.limitLabel': 'Шектеу',
  'budget.statusOk': 'Жақсы',
  'budget.statusWarning': 'Шектеуге жақын',
  'budget.statusOver': 'Шектеу асқан',
  'budget.deleteConfirm': 'Бұл шектеуді жою керек пе? Әрекетті болдырмауға болмайды.',
  'budget.noSpending': 'Таңдалған айда бұл санат бойынша шығыстар жоқ.',
  'budget.errorCategoryRequired': 'Санатты таңдаңыз.',
  'budget.errorLimitRequired': 'Шектеуді енгізіңіз.',
  'budget.errorLimitInteger': 'Шектеу бүтін сан болуы керек (үлесті емес).',
  'budget.errorLimitPositive': 'Шектеу нөлден үлкен болуы керек.',
  'budget.errorLimitTooLarge': 'Шектеу 100 000 000 KZT аспауы керек.',
  'budget.errorDuplicate': 'Бұл санат пен айға шектеу қазірдің өзінде бар.',
  'budget.percentUsed': '{percent}% пайдаланылды',

  // Filters (FR-14)
  'filters.typeAll': 'Түрі: барлығы',
  'filters.categoryAll': 'Санат: барлығы',
  'filters.from': 'Бастап',
  'filters.to': 'Дейін',
  'filters.dateRange': 'Күндер ауқымы',
  'filters.reset': 'Сүзгілерді қалпына келтіру',
  'filters.apply': 'Қолдану',

  // Savings goals (FR-10, FR-11)
  'goals.title': 'Жинау мақсаттары',
  'goals.add': 'Жаңа мақсат',
  'goals.edit': 'Мақсатты өзгерту',
  'goals.empty': 'Мақсаттар әлі жоқ. Жоспармен жинауды бастау үшін алғашқы мақсатыңызды жасаңыз.',
  'goals.name': 'Мақсат атауы',
  'goals.namePlaceholder': 'мысалы, Жаңа ноутбук',
  'goals.target': 'Мақсат сома (KZT)',
  'goals.saved': 'Жиналды',
  'goals.savedInitial': 'Қазірдің өзінде жиналған (міндетті емес)',
  'goals.deadline': 'Мерзім (міндетті емес)',
  'goals.progress': '{percent}%',
  'goals.remaining': 'Жинауға қалды',
  'goals.complete': 'Мақсатқа қол жеткізілді',
  'goals.addMoney': 'Толтыру',
  'goals.addMoneyTitle': 'Мақсатты толтыру',
  'goals.addMoneyAmount': 'Толтыру сомасы (KZT)',
  'goals.goalNote': 'Мақсаттар — тек жоспар. Мақсатты толтыру балансыңызды өзгертпейді.',
  'goals.deleteConfirm': 'Бұл мақсатты жою керек пе? Әрекетті болдырмауға болмайды.',
  'goals.deadlineBy': '{date} дейін',
  'goals.errorNameRequired': 'Мақсат атауын енгізіңіз.',
  'goals.errorNameTooLong': 'Атау 50 таңбадан аспауы керек.',
  'goals.errorTargetRequired': 'Мақсат сомасын енгізіңіз.',
  'goals.errorTargetInteger': 'Мақсат бүтін сан болуы керек (үлесті емес).',
  'goals.errorTargetPositive': 'Мақсат нөлден үлкен болуы керек.',
  'goals.errorTargetTooLarge': 'Мақсат 100 000 000 KZT аспауы керек.',
  'goals.errorSavedInvalid': 'Жиналған сома нөлден кем емес бүтін сан болуы керек.',
  'goals.errorSavedTooLarge': 'Жиналған сома 100 000 000 KZT аспауы керек.',
  'goals.errorDeadlineInvalid': 'Дұрыс күнді енгізіңіз.',
  'goals.errorAmountToAdd': 'Нөлден үлкен бүтін соманы теңгемен енгізіңіз.',

  // Analytics (FR-12, FR-13)
  'analytics.title': 'Аналитика',
  'analytics.incomeExpenseChart': 'Айлар бойынша табыс пен шығыс',
  'analytics.incomeExpenseHint': 'Соңғы 12 ай, ағымдағы айды қоса.',
  'analytics.categoryChart': 'Санаттар бойынша шығыстар',
  'analytics.categoryMonth': 'Ай',
  'analytics.legendIncome': 'Табыс',
  'analytics.legendExpenses': 'Шығыс',
  'analytics.viewAsTable': 'Кесте түрінде көру',
  'analytics.viewAsChart': 'Диаграмма түрінде көру',
  'analytics.tableIncome': 'Табыс (KZT)',
  'analytics.tableExpenses': 'Шығыс (KZT)',
  'analytics.tableCategory': 'Санат',
  'analytics.tableShare': 'Үлесі',
  'analytics.emptyMonthly': 'Соңғы 12 айда операциялар жоқ. Диаграмманы көру үшін операция қосыңыз.',
  'analytics.emptyCategory': 'Таңдалған айда шығыстар жоқ.',
  'analytics.chartSummary': 'Диаграмма деректері қысқаша: {summary}',
  'analytics.totalExpenses': 'Барлық шығыс',

  // Categories
  'category.food': 'Тамақ',
  'category.transport': 'Көлік',
  'category.education': 'Білім',
  'category.housing': 'Тұрғын үй',
  'category.entertainment': 'Ойын-сауық',

  // Income sources
  'source.scholarship': 'Стипендия',
  'source.salary': 'Жалақы',
  'source.other': 'Басқа',

  // About
  'about.title': 'Жоба туралы',
  'about.intro':
    'StudentBudget — университеттің бағдарламалық инженерия курсы аясында студенттер жасаған оқу бюджетін жоспарлау құралы.',
  'about.purpose': 'Ол өз ақшаңызды қадағалауға көмектеседі. Банкпен байланысы жоқ.',
  'about.disclaimerTitle': 'Қаржылық жауапкершіліктен бас тарту',
  'about.disclaimer':
    'StudentBudget — оқу мақсатындағы бюджет құралы. Ол өз ақшаңызды жазып, реттеуге көмектеседі. Ол кәсіби қаржы кеңесі бермейді және білікті қаржы маманының кеңесін алмастырмайды.',

  // Privacy & Contact
  'privacy.title': 'Құпиялық және байланыс',
  'privacy.storageHeading': 'Деректеріңіз қайда сақталады',
  'privacy.storageText':
    'StudentBudget деректеріңізді еш жерге жібермейді. Жазбаларыңыз осы браузерде қалады. Жазбалар оларды енгізген браузерде қалады: StudentBudget-ті басқа браузерде немесе құрылғыда ашу оларды көрсетпейді және жоймайды.',
  'privacy.risksHeading': 'Білуіңіз керек қауіптер',
  'privacy.risk1': 'Осы браузерді пайдаланатын кез келген адам деректеріңізді көре алады.',
  'privacy.risk2': 'Браузер деректерін тазарту жазбаларыңызды біржолата жояды.',
  'privacy.risk3':
    'Сақтау орны блокталса немесе толса, қосымша ескертеді — деректер сақталмауы мүмкін.',
  'privacy.noSensitiveHeading': 'Біз ешқашан жинамайтын деректер',
  'privacy.noSensitiveText':
    'Біз банк картасының нөмірлерін, банк деректемелерін, құпиясөздерді немесе құжаттарды ешқашан сұрамаймыз, ал қаржы деректеріңіз ешқашан серверге жіберілмейді.',
  'privacy.contactHeading': 'Байланыс',
  'privacy.contactText':
    'Жоба туралы сұрағыңыз бар ма? Расталғаннан кейін сұрақтарды оқытушымыздың ресми университет байланысы арқылы жіберуіне болады немесе жобаның репозиторий жазбаларына қалдыруға болады. Жеке электрондық адрестер жарияланбайды.',

  // Settings
  'settings.title': 'Параметрлер',
  'settings.languageHeading': 'Тіл',
  'settings.languageHint': 'Интерфейс бірден ауысады. Таңдауыңыз осы браузерде сақталады.',
  'settings.dangerHeading': 'Қауіпті аймақ',
  'settings.deleteAll': 'Барлық деректерді жою',
  'settings.deleteAllConfirmTitle': 'Барлық деректерді жою керек пе?',
  'settings.deleteAllConfirmText':
    'Бұл осы браузерде сақталған барлық операцияларды, шектеулер мен мақсаттарды біржолата жояды. Әрекетті болдырмауға болмайды.',
  'settings.deleteAllPrompt': 'Барлық деректерді біржола жою үшін DELETE деп жазыңыз.',
  'settings.deleteAllPlaceholder': 'DELETE деп жазыңыз',
  'settings.deleteAllButton': 'Барлығын жою',
  'settings.deleteAllMismatch': 'Жоюды қосу үшін DELETE деп жазыңыз (бас әріптермен).',
  'settings.deleted': 'Барлық деректер жойылды.',
  'settings.aboutData': 'Деректеріңіз',
  'settings.dataSummary': 'Осы браузерде сақталған операциялар: {count}.',
};

export type KkTranslationKey = keyof typeof kk;
export const KK: Language = 'kk';
export default kk;

import type {
  ApplicantRole,
  HelpCategory,
  OrgInfo,
  RequestStatus,
  StaffMember,
  StatusStyle,
  UrgencyOption,
} from '../types';

export const ORG_INFO: OrgInfo = {
  shortName: 'БФ «Опора»',
  fullName: 'Благодійний фонд «Опора»',
  tagline: 'Гуманітарна допомога, підтримка родин і відновлення громад України',
  mission:
    'Ми системно допомагаємо родинам, дітям, літнім людям та громадам, які постраждали внаслідок війни. Працюємо прозоро, оперативно та з повагою до кожної людини.',
  phone: '+38 (080) 033-45-20',
  phoneHref: 'tel:+380800334520',
  mobile: '+38 (067) 412-88-90',
  mobileHref: 'tel:+380674128890',
  email: 'help@opora-fund.org.ua',
  emailHref: 'mailto:help@opora-fund.org.ua',
  address: 'м. Київ, вул. Січових Стрільців, 52А, офіс 14',
  schedule: 'Пн–Сб: 09:00–19:00 (гаряча лінія щодня 08:00–21:00)',
  telegramHandle: '@OporaHelpBot',
  telegramUrl: 'https://t.me/OporaHelpBot',
  edrpou: '44821930',
  bankName: 'АТ КБ «ПриватБанк»',
  iban: 'UA423052990000026009046218491',
  socials: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
    telegram: 'https://t.me/OporaHelpBot',
  },
};

export const APPLICANT_ROLES: ApplicantRole[] = [
  'Особисто',
  'Член родини',
  'Представник сім’ї',
  'Представник громади',
  'Волонтер',
  'Представник ГО',
  'Представник держустанови',
  'Представник військового підрозділу',
  'Інше',
];

export const HELP_CATEGORIES: HelpCategory[] = [
  'Продукти харчування',
  'Засоби гігієни',
  'Евакуація',
  'Будівельні матеріали',
  'Допомога дітям',
  'Допомога громаді',
  'Інше',
];

export const URGENCY_LEVELS: UrgencyOption[] = [
  {
    value: 'Звичайна',
    label: 'Звичайна',
    description: 'Розгляд протягом 3–5 робочих днів',
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
  },
  {
    value: 'Терміново',
    label: 'Терміново',
    description: 'Потреба актуальна найближчі 1–2 дні',
    badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
  },
  {
    value: 'Критично',
    label: 'Критично',
    description: 'Загроза життю, здоров’ю або повна відсутність базових ресурсів',
    badgeClass: 'bg-red-50 text-red-700 border-red-200',
  },
];

export const REQUEST_STATUSES: RequestStatus[] = [
  'Отримано',
  'Переглядається',
  'Потрібно уточнення',
  'Взято в роботу',
  'Машина виїхала',
  'Допомогу доставлено',
  'Виконано',
  'Відхилено',
];

export const STATUS_CONFIG: Record<RequestStatus, StatusStyle> = {
  Отримано: {
    badge: 'bg-blue-50 text-blue-700 border-blue-200',
    dot: 'bg-blue-500',
  },
  Переглядається: {
    badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dot: 'bg-indigo-500',
  },
  'Потрібно уточнення': {
    badge: 'bg-amber-50 text-amber-800 border-amber-200',
    dot: 'bg-amber-500',
  },
  'Взято в роботу': {
    badge: 'bg-sky-50 text-sky-800 border-sky-200',
    dot: 'bg-sky-500',
  },
  'Машина виїхала': {
    badge: 'bg-orange-50 text-orange-800 border-orange-200',
    dot: 'bg-orange-500',
  },
  'Допомогу доставлено': {
    badge: 'bg-teal-50 text-teal-800 border-teal-200',
    dot: 'bg-teal-500',
  },
  Виконано: {
    badge: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    dot: 'bg-emerald-500',
  },
  Відхилено: {
    badge: 'bg-rose-50 text-rose-700 border-rose-200',
    dot: 'bg-rose-500',
  },
};

export const UKRAINE_OBLASTS: string[] = [
  'Вінницька область',
  'Волинська область',
  'Дніпропетровська область',
  'Донецька область',
  'Житомирська область',
  'Закарпатська область',
  'Запорізька область',
  'Івано-Франківська область',
  'Київська область',
  'м. Київ',
  'Кіровоградська область',
  'Луганська область',
  'Львівська область',
  'Миколаївська область',
  'Одеська область',
  'Полтавська область',
  'Рівненська область',
  'Сумська область',
  'Тернопільська область',
  'Харківська область',
  'Херсонська область',
  'Хмельницька область',
  'Черкаська область',
  'Чернівецька область',
  'Чернігівська область',
];

export const STAFF_MEMBERS: StaffMember[] = [
  'Не призначено',
  'Олена Коваленко',
  'Дмитро Мельник',
  'Ірина Савченко',
  'Андрій Бондар',
  'Наталія Шевченко',
];

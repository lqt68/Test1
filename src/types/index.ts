export type ApplicantRole =
  | 'Особисто'
  | 'Член родини'
  | 'Представник сім’ї'
  | 'Представник громади'
  | 'Волонтер'
  | 'Представник ГО'
  | 'Представник держустанови'
  | 'Представник військового підрозділу'
  | 'Інше';

export type HelpCategory =
  | 'Продукти харчування'
  | 'Засоби гігієни'
  | 'Евакуація'
  | 'Будівельні матеріали'
  | 'Допомога дітям'
  | 'Допомога громаді'
  | 'Інше';

export type UrgencyLevel = 'Звичайна' | 'Терміново' | 'Критично';

export type RequestStatus =
  | 'Отримано'
  | 'Переглядається'
  | 'Потрібно уточнення'
  | 'Взято в роботу'
  | 'Машина виїхала'
  | 'Допомогу доставлено'
  | 'Виконано'
  | 'Відхилено';

export type StaffMember =
  | 'Не призначено'
  | 'Олена Коваленко'
  | 'Дмитро Мельник'
  | 'Ірина Савченко'
  | 'Андрій Бондар'
  | 'Наталія Шевченко';

export type DocumentCategory =
  | 'Усі документи'
  | 'Статутні документи'
  | 'Реєстраційні документи'
  | 'Дозволи та сертифікати'
  | 'Офіційні листи';

export type ToastType = 'success' | 'info' | 'warning';

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  title: string;
}

export interface RequestHistoryEntry {
  date: string;
  action: string;
  author: string;
  comment: string;
}

export interface HelpRequest {
  id: number;
  date: string;
  fullName: string;
  phone: string;
  contactExtra: string;
  email: string;
  peopleCount: number;
  role: ApplicantRole;
  representing: string;
  oblast: string;
  settlement: string;
  address: string;
  categories: HelpCategory[];
  description: string;
  amount: string;
  urgency: UrgencyLevel;
  additionalInfo: string;
  status: RequestStatus;
  assignee: StaffMember;
  history: RequestHistoryEntry[];
}

export interface HelpRequestFormData {
  fullName: string;
  phone: string;
  contactExtra: string;
  email: string;
  peopleCount: string;
  role: ApplicantRole;
  representing: string;
  oblast: string;
  settlement: string;
  address: string;
  categories: HelpCategory[];
  description: string;
  amount: string;
  urgency: UrgencyLevel;
  additionalInfo: string;
  consent: boolean;
}

export interface FeedbackFormData {
  type: string;
  text: string;
  contact: string;
}

export interface OrgInfo {
  shortName: string;
  fullName: string;
  tagline: string;
  mission: string;
  phone: string;
  phoneHref: string;
  mobile: string;
  mobileHref: string;
  email: string;
  emailHref: string;
  address: string;
  schedule: string;
  telegramHandle: string;
  telegramUrl: string;
  edrpou: string;
  bankName: string;
  iban: string;
  socials: {
    facebook: string;
    instagram: string;
    youtube: string;
    telegram: string;
  };
}

export interface UrgencyOption {
  value: UrgencyLevel;
  label: string;
  description: string;
  badgeClass: string;
}

export interface StatusStyle {
  badge: string;
  dot: string;
}

export type DirectionIconName =
  | 'ShoppingBasket'
  | 'HeartHandshake'
  | 'Truck'
  | 'Hammer'
  | 'Baby'
  | 'Building2';

export interface DirectionItem {
  id: string;
  title: string;
  category: HelpCategory;
  description: string;
  icon: DirectionIconName;
  color: string;
}

export interface NewsItem {
  id: number;
  date: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  content: string[];
}

export interface GalleryItem {
  id: number;
  title: string;
  location: string;
  date: string;
  image: string;
}

export type StatIconName = 'CheckCircle2' | 'Users' | 'MapPin';

export interface AchievementStat {
  id: string;
  value: string;
  label: string;
  note: string;
  icon: StatIconName;
}

export interface ProjectItem {
  id: number;
  title: string;
  date: string;
  region: string;
  result: string;
  description: string;
  image: string;
}

export interface VideoReport {
  id: number;
  title: string;
  date: string;
  duration: string;
  thumbnail: string;
  summary: string;
  highlights: string[];
}

export interface FinancialSummaryRow {
  month: string;
  income: number;
  directHelp: number;
  logistics: number;
  admin: number;
  requestsClosed: number;
}

export interface ExpenseBreakdownItem {
  label: string;
  percent: number;
  color: string;
}

export interface PreviewableDocument {
  id: string;
  title: string;
  date: string;
  size: string;
  docNumber?: string;
  category?: string;
  period?: string;
  previewParagraphs: string[];
  summaryRows?: Array<{ label: string; value: string }>;
}

export interface FinancialPdfReport extends PreviewableDocument {
  period: string;
  docNumber: string;
  category: string;
  summaryRows: Array<{ label: string; value: string }>;
}

export interface OfficialDocument extends PreviewableDocument {
  category: Exclude<DocumentCategory, 'Усі документи'>;
  docNumber: string;
}

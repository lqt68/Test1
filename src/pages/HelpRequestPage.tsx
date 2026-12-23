import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  User,
  MapPin,
  PackageOpen,
  ShieldCheck,
  AlertCircle,
  ArrowRight,
  Send,
  RotateCcw,
} from 'lucide-react';
import {
  APPLICANT_ROLES,
  HELP_CATEGORIES,
  UKRAINE_OBLASTS,
  URGENCY_LEVELS,
} from '../data/constants';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';
import type {
  ApplicantRole,
  HelpCategory,
  HelpRequest,
  HelpRequestFormData,
  UrgencyLevel,
} from '../types';

type FormErrors = Partial<Record<keyof HelpRequestFormData, string>>;

const INITIAL_FORM: HelpRequestFormData = {
  fullName: '',
  phone: '',
  contactExtra: '',
  email: '',
  peopleCount: '1',
  role: 'Особисто',
  representing: '',
  oblast: '',
  settlement: '',
  address: '',
  categories: [],
  description: '',
  amount: '',
  urgency: 'Звичайна',
  additionalInfo: '',
  consent: false,
};

export default function HelpRequestPage() {
  const [searchParams] = useSearchParams();
  const { addRequest, openPrivacy, openTelegram } = useApp();
  const { showToast } = useToast();

  const [form, setForm] = useState<HelpRequestFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRequest, setSubmittedRequest] = useState<HelpRequest | null>(null);

  useEffect(() => {
    const categoryParam = searchParams.get('category') as HelpCategory | null;
    if (categoryParam && HELP_CATEGORIES.includes(categoryParam)) {
      setForm((prev) => ({
        ...prev,
        categories: prev.categories.includes(categoryParam)
          ? prev.categories
          : [...prev.categories, categoryParam],
      }));
    }
  }, [searchParams]);

  const handleChange = <K extends keyof HelpRequestFormData>(
    field: K,
    value: HelpRequestFormData[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const toggleCategory = (cat: HelpCategory) => {
    setForm((prev) => {
      const exists = prev.categories.includes(cat);
      const next = exists
        ? prev.categories.filter((c) => c !== cat)
        : [...prev.categories, cat];
      return { ...prev, categories: next };
    });
    if (errors.categories) {
      setErrors((prev) => ({ ...prev, categories: '' }));
    }
  };

  const validate = (): boolean => {
    const newErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 3) {
      newErrors.fullName = 'Вкажіть ім’я та прізвище (мінімум 3 символи)';
    }
    if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 9) {
      newErrors.phone = 'Вкажіть коректний номер телефону';
    }
    if (!form.oblast) {
      newErrors.oblast = 'Оберіть область';
    }
    if (!form.settlement.trim()) {
      newErrors.settlement = 'Вкажіть населений пункт';
    }
    if (form.categories.length === 0) {
      newErrors.categories = 'Оберіть хоча б один тип допомоги';
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      newErrors.description = 'Коротко опишіть ситуацію (мінімум 10 символів)';
    }
    if (!form.consent) {
      newErrors.consent = 'Потрібно надати згоду на обробку персональних даних';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Будь ласка, перевірте обов’язкові поля форми.', 'warning', 'Перевірте дані');
      return;
    }

    const created = addRequest(form);
    setSubmittedRequest(created);
    showToast(
      `Заявка №${created.id} додана до системи та вже доступна в «Демо адмінки».`,
      'success',
      'Заявку успішно зареєстровано'
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    setSubmittedRequest(null);
  };

  if (submittedRequest) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-sm text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
            <CheckCircle2 className="h-9 w-9" />
          </div>

          <h1 className="mt-6 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
            Заявку успішно надіслано!
          </h1>

          <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-5 text-base font-medium text-emerald-950 leading-relaxed">
            Заявка №{submittedRequest.id} отримана організацією. Поточний статус: «Отримано». Сповіщення надіслано операторам.
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-2xl bg-slate-50 p-5 text-left text-sm sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-slate-500">Заявник</p>
              <p className="font-semibold text-slate-900">{submittedRequest.fullName}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Телефон</p>
              <p className="font-semibold text-slate-900">{submittedRequest.phone}</p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Локація</p>
              <p className="font-semibold text-slate-900">
                {submittedRequest.settlement}, {submittedRequest.oblast}
              </p>
            </div>
            <div>
              <p className="text-xs font-medium text-slate-500">Категорії допомоги</p>
              <p className="font-semibold text-slate-900">
                {submittedRequest.categories.join(', ')}
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark transition-colors"
            >
              Переглянути в Демо адмінки
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Подати ще одну заявку
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              На головну
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Онлайн-звернення
            </span>
            <h1 className="mt-1.5 font-heading text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Звернутися за допомогою
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Заповніть форму нижче — усі поля з <span className="text-red-500 font-semibold">*</span> є обов’язковими. Після відправлення заявка одразу потрапляє до демонстраційної адмін-панелі.
            </p>
          </div>
          <button
            type="button"
            onClick={openTelegram}
            className="inline-flex items-center gap-2 self-start rounded-xl border border-sky-200 bg-sky-50 px-4 py-2.5 text-xs font-semibold text-[#1d6fb0] hover:bg-sky-100 transition-colors shrink-0 cursor-pointer"
          >
            <Send className="h-4 w-4" />
            Або через Telegram-бот
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
          {/* Section 1: Дані заявника */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <User className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  1. Дані заявника
                </h2>
                <p className="text-xs text-slate-500">
                  Контактна інформація для зв’язку та уточнення деталей
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Ім’я та прізвище <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Наприклад, Марія Коваленко"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                    errors.fullName
                      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                      : 'border-slate-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/15'
                  }`}
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Номер телефону <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+380 (XX) XXX-XX-XX"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                    errors.phone
                      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                      : 'border-slate-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/15'
                  }`}
                />
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Telegram або інший контакт
                </label>
                <input
                  type="text"
                  value={form.contactExtra}
                  onChange={(e) => handleChange('contactExtra', e.target.value)}
                  placeholder="@username або Viber / Signal"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Email <span className="text-xs font-normal text-slate-400">(необов’язково)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="name@example.com"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Кількість осіб
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={form.peopleCount}
                  onChange={(e) => handleChange('peopleCount', e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Статус / роль заявника
                </label>
                <select
                  value={form.role}
                  onChange={(e) => handleChange('role', e.target.value as ApplicantRole)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                >
                  {APPLICANT_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Кого представляє
                </label>
                <input
                  type="text"
                  value={form.representing}
                  onChange={(e) => handleChange('representing', e.target.value)}
                  placeholder="Наприклад, багатодітна родина, шелтер для ВПО, назва ГО або громади"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Локація */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  2. Локація
                </h2>
                <p className="text-xs text-slate-500">
                  Де саме потрібна доставка або евакуація
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Область <span className="text-red-500">*</span>
                </label>
                <select
                  value={form.oblast}
                  onChange={(e) => handleChange('oblast', e.target.value)}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                    errors.oblast
                      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                      : 'border-slate-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/15'
                  }`}
                >
                  <option value="">Оберіть область...</option>
                  {UKRAINE_OBLASTS.map((obl) => (
                    <option key={obl} value={obl}>
                      {obl}
                    </option>
                  ))}
                </select>
                {errors.oblast && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.oblast}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Населений пункт <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={form.settlement}
                  onChange={(e) => handleChange('settlement', e.target.value)}
                  placeholder="Наприклад, м. Ізюм"
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                    errors.settlement
                      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                      : 'border-slate-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/15'
                  }`}
                />
                {errors.settlement && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.settlement}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Адреса або орієнтовне місце
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Вулиця, будинок, квартира або відділення пошти / орієнтир"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Деталі допомоги */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent">
                <PackageOpen className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-heading text-lg font-bold text-slate-900">
                  3. Деталі допомоги
                </h2>
                <p className="text-xs text-slate-500">
                  Оберіть потрібні категорії та опишіть вашу ситуацію
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <div>
                <label className="mb-2.5 block text-sm font-semibold text-slate-800">
                  Тип допомоги <span className="text-red-500">*</span>{' '}
                  <span className="text-xs font-normal text-slate-500">(можна обрати декілька)</span>
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {HELP_CATEGORIES.map((cat) => {
                    const checked = form.categories.includes(cat);
                    return (
                      <label
                        key={cat}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-medium transition-colors ${
                          checked
                            ? 'border-primary bg-primary-soft text-primary'
                            : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat)}
                          className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                        />
                        <span>{cat}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.categories && (
                  <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.categories}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Опис ситуації <span className="text-red-500">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Опишіть вашу потребу, склад родини, вік дітей або інші важливі деталі..."
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                    errors.description
                      ? 'border-red-400 bg-red-50/40 focus:border-red-500'
                      : 'border-slate-300 bg-white focus:border-primary focus:ring-2 focus:ring-primary/15'
                  }`}
                />
                {errors.description && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.description}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Обсяг / кількість допомоги
                </label>
                <input
                  type="text"
                  value={form.amount}
                  onChange={(e) => handleChange('amount', e.target.value)}
                  placeholder="Наприклад, 2 продуктові набори, 10 листів OSB, 1 дитячий бокс"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>

              <div>
                <label className="mb-2.5 block text-sm font-semibold text-slate-800">
                  Терміновість
                </label>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {URGENCY_LEVELS.map((lvl) => {
                    const selected = form.urgency === lvl.value;
                    return (
                      <label
                        key={lvl.value}
                        className={`flex cursor-pointer flex-col rounded-xl border p-3.5 transition-colors ${
                          selected
                            ? 'border-primary bg-primary-soft ring-1 ring-primary/20'
                            : 'border-slate-200 bg-white hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="urgency"
                            value={lvl.value}
                            checked={selected}
                            onChange={(e) =>
                              handleChange('urgency', e.target.value as UrgencyLevel)
                            }
                            className="h-4 w-4 border-slate-300 text-primary focus:ring-primary"
                          />
                          <span className="text-sm font-bold text-slate-900">
                            {lvl.label}
                          </span>
                        </div>
                        <span className="mt-1.5 pl-6 text-xs text-slate-500 leading-snug">
                          {lvl.description}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                  Додаткова інформація
                </label>
                <textarea
                  rows={2}
                  value={form.additionalInfo}
                  onChange={(e) => handleChange('additionalInfo', e.target.value)}
                  placeholder="Зручний час для дзвінка, особливі умови доступу, можливість самовивозу тощо"
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15 transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Consent & Submit */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => handleChange('consent', e.target.checked)}
                className="mt-1 h-4.5 w-4.5 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <span className="text-sm text-slate-700 leading-relaxed">
                Я даю згоду на обробку персональних даних <span className="text-red-500">*</span> та погоджуюсь із{' '}
                <button
                  type="button"
                  onClick={openPrivacy}
                  className="font-semibold text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary cursor-pointer"
                >
                  Політикою обробки персональних даних
                </button>
                .
              </span>
            </label>
            {errors.consent && (
              <p className="mt-2 flex items-center gap-1 text-xs text-red-600 pl-7">
                <AlertCircle className="h-3.5 w-3.5" />
                {errors.consent}
              </p>
            )}

            <div className="mt-6 flex flex-col items-stretch justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <p className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                Демо-режим: дані зберігаються локально у вашому браузері.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-8 py-3.5 text-base font-bold text-white shadow-md shadow-accent/25 hover:bg-accent-hover transition-colors cursor-pointer"
              >
                Відправити заявку
                <ArrowRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

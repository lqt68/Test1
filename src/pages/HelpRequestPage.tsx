import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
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

const inputBase =
  'w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 outline-none transition-colors';
const inputOk = 'border-line-strong bg-surface focus:border-primary focus:ring-2 focus:ring-primary/10';
const inputErr = 'border-red-400 bg-red-50/40 focus:border-red-500';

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
      <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="animate-fade-in-up rounded-xl border border-line bg-surface p-8 sm:p-10">
          <div className="flex items-center gap-3 text-emerald-700">
            <CheckCircle2 className="h-6 w-6 shrink-0" />
            <span className="text-xs font-semibold uppercase tracking-wider">
              Реєстрація завершена
            </span>
          </div>

          <h1 className="mt-4 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            Заявку успішно надіслано
          </h1>

          <div className="mt-5 border-l-2 border-emerald-600 bg-emerald-50/70 px-4 py-3.5 text-sm sm:text-base font-medium text-emerald-950 leading-relaxed">
            Заявка №{submittedRequest.id} отримана організацією. Поточний статус: «Отримано». Сповіщення надіслано операторам.
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-line py-5 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs text-ink-subtle">Заявник</dt>
              <dd className="mt-0.5 font-semibold text-ink">{submittedRequest.fullName}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-subtle">Телефон</dt>
              <dd className="mt-0.5 font-semibold text-ink tabular-nums">{submittedRequest.phone}</dd>
            </div>
            <div>
              <dt className="text-xs text-ink-subtle">Локація</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {submittedRequest.settlement}, {submittedRequest.oblast}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-ink-subtle">Категорії допомоги</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {submittedRequest.categories.join(', ')}
              </dd>
            </div>
          </dl>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/admin"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light transition-colors"
            >
              Переглянути в Демо адмінки
              <ArrowRight className="h-4 w-4" />
            </Link>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:bg-surface-muted transition-colors cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              Подати ще одну заявку
            </button>
            <Link
              to="/"
              className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-ink-muted hover:text-ink transition-colors"
            >
              На головну
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div>
      {/* Editorial page header */}
      <section className="bg-surface border-b border-line py-10 sm:py-12">
        <div className="mx-auto flex max-w-4xl flex-col justify-between gap-4 px-4 sm:flex-row sm:items-end sm:px-6 lg:px-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
              Онлайн-звернення
            </p>
            <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
              Звернутися за допомогою
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
              Заповніть форму нижче — поля з <span className="text-red-600 font-semibold">*</span> є обов’язковими. Заявка одразу з’являється в «Демо адмінки».
            </p>
          </div>
          <button
            type="button"
            onClick={openTelegram}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-line-strong bg-canvas px-4 py-2 text-xs font-semibold text-ink hover:bg-surface-muted transition-colors shrink-0 cursor-pointer"
          >
            <Send className="h-3.5 w-3.5 text-primary" />
            Через Telegram-бот
          </button>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="space-y-8" noValidate>
          {/* Section 01 */}
          <fieldset className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <legend className="sr-only">Дані заявника</legend>
            <div className="mb-6 flex items-baseline gap-3 border-b border-line pb-4">
              <span className="text-xs font-semibold text-ink-subtle tabular-nums">01 /</span>
              <div>
                <h2 className="font-heading text-lg font-bold text-ink">Дані заявника</h2>
                <p className="text-xs text-ink-subtle">Контакти для зв’язку та уточнення деталей</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Ім’я та прізвище <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={form.fullName}
                  onChange={(e) => handleChange('fullName', e.target.value)}
                  placeholder="Наприклад, Марія Коваленко"
                  className={`${inputBase} ${errors.fullName ? inputErr : inputOk}`}
                />
                {errors.fullName && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.fullName}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Номер телефону <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => handleChange('phone', e.target.value)}
                  placeholder="+380 (XX) XXX-XX-XX"
                  className={`${inputBase} ${errors.phone ? inputErr : inputOk}`}
                />
                {errors.phone && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Telegram або інший контакт
                </label>
                <input
                  type="text"
                  value={form.contactExtra}
                  onChange={(e) => handleChange('contactExtra', e.target.value)}
                  placeholder="@username або Viber / Signal"
                  className={`${inputBase} ${inputOk}`}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Email <span className="text-xs font-normal text-ink-subtle">(необов’язково)</span>
                </label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleChange('email', e.target.value)}
                  placeholder="name@example.com"
                  className={`${inputBase} ${inputOk}`}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Кількість осіб
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={form.peopleCount}
                  onChange={(e) => handleChange('peopleCount', e.target.value)}
                  className={`${inputBase} ${inputOk} tabular-nums`}
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Статус / роль заявника
                </label>
                <select
                  value={form.role}
                  onChange={(e) => handleChange('role', e.target.value as ApplicantRole)}
                  className={`${inputBase} ${inputOk}`}
                >
                  {APPLICANT_ROLES.map((role) => (
                    <option key={role} value={role}>
                      {role}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Кого представляє
                </label>
                <input
                  type="text"
                  value={form.representing}
                  onChange={(e) => handleChange('representing', e.target.value)}
                  placeholder="Наприклад, багатодітна родина, шелтер для ВПО, назва ГО або громади"
                  className={`${inputBase} ${inputOk}`}
                />
              </div>
            </div>
          </fieldset>

          {/* Section 02 */}
          <fieldset className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <legend className="sr-only">Локація</legend>
            <div className="mb-6 flex items-baseline gap-3 border-b border-line pb-4">
              <span className="text-xs font-semibold text-ink-subtle tabular-nums">02 /</span>
              <div>
                <h2 className="font-heading text-lg font-bold text-ink">Локація</h2>
                <p className="text-xs text-ink-subtle">Місце доставки допомоги або евакуації</p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Область <span className="text-red-600">*</span>
                </label>
                <select
                  value={form.oblast}
                  onChange={(e) => handleChange('oblast', e.target.value)}
                  className={`${inputBase} ${errors.oblast ? inputErr : inputOk}`}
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
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Населений пункт <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  value={form.settlement}
                  onChange={(e) => handleChange('settlement', e.target.value)}
                  placeholder="Наприклад, м. Ізюм"
                  className={`${inputBase} ${errors.settlement ? inputErr : inputOk}`}
                />
                {errors.settlement && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.settlement}
                  </p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Адреса або орієнтовне місце
                </label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => handleChange('address', e.target.value)}
                  placeholder="Вулиця, будинок, квартира або відділення пошти / орієнтир"
                  className={`${inputBase} ${inputOk}`}
                />
              </div>
            </div>
          </fieldset>

          {/* Section 03 */}
          <fieldset className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <legend className="sr-only">Деталі допомоги</legend>
            <div className="mb-6 flex items-baseline gap-3 border-b border-line pb-4">
              <span className="text-xs font-semibold text-ink-subtle tabular-nums">03 /</span>
              <div>
                <h2 className="font-heading text-lg font-bold text-ink">Деталі допомоги</h2>
                <p className="text-xs text-ink-subtle">Оберіть потрібні категорії та опишіть ситуацію</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="mb-2.5 block text-sm font-medium text-ink">
                  Тип допомоги <span className="text-red-600">*</span>{' '}
                  <span className="text-xs font-normal text-ink-subtle">(можна обрати декілька)</span>
                </label>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
                  {HELP_CATEGORIES.map((cat) => {
                    const checked = form.categories.includes(cat);
                    return (
                      <label
                        key={cat}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                          checked
                            ? 'border-primary bg-primary-soft text-primary'
                            : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink'
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleCategory(cat)}
                          className="h-4 w-4 rounded border-line-strong accent-primary"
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
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Опис ситуації <span className="text-red-600">*</span>
                </label>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  placeholder="Опишіть вашу потребу, склад родини, вік дітей або інші важливі деталі..."
                  className={`${inputBase} ${errors.description ? inputErr : inputOk}`}
                />
                {errors.description && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                    <AlertCircle className="h-3.5 w-3.5" />
                    {errors.description}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Обсяг / кількість допомоги
                </label>
                <input
                  type="text"
                  value={form.amount}
                  onChange={(e) => handleChange('amount', e.target.value)}
                  placeholder="Наприклад, 2 продуктові набори, 10 листів OSB, 1 дитячий бокс"
                  className={`${inputBase} ${inputOk}`}
                />
              </div>

              <div>
                <label className="mb-2.5 block text-sm font-medium text-ink">
                  Терміновість
                </label>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {URGENCY_LEVELS.map((lvl) => {
                    const selected = form.urgency === lvl.value;
                    return (
                      <label
                        key={lvl.value}
                        className={`flex cursor-pointer flex-col rounded-lg border p-3.5 transition-colors ${
                          selected
                            ? 'border-primary bg-primary-soft'
                            : 'border-line bg-surface hover:bg-canvas'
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
                            className="h-4 w-4 accent-primary"
                          />
                          <span className="text-sm font-semibold text-ink">
                            {lvl.label}
                          </span>
                        </div>
                        <span className="mt-1 pl-6 text-xs text-ink-subtle leading-snug">
                          {lvl.description}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-ink">
                  Додаткова інформація
                </label>
                <textarea
                  rows={2}
                  value={form.additionalInfo}
                  onChange={(e) => handleChange('additionalInfo', e.target.value)}
                  placeholder="Зручний час для дзвінка, особливі умови доступу, можливість самовивозу тощо"
                  className={`${inputBase} ${inputOk}`}
                />
              </div>
            </div>
          </fieldset>

          {/* Consent & Submit */}
          <div className="rounded-xl border border-line bg-surface p-6 sm:p-7">
            <label className="flex cursor-pointer items-start gap-3">
              <input
                type="checkbox"
                checked={form.consent}
                onChange={(e) => handleChange('consent', e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded border-line-strong accent-primary"
              />
              <span className="text-sm text-ink-muted leading-relaxed">
                Я даю згоду на обробку персональних даних <span className="text-red-600">*</span> та погоджуюсь із{' '}
                <button
                  type="button"
                  onClick={openPrivacy}
                  className="font-semibold text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary cursor-pointer"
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

            <div className="mt-6 flex flex-col items-stretch justify-between gap-4 border-t border-line pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-ink-subtle">
                Демо-режим: усі дані зберігаються локально у вашому браузері.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-7 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
              >
                Відправити заявку
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

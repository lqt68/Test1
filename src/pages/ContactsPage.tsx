import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  Globe,
  Share2,
  PlayCircle,
  MessageSquareWarning,
  ArrowRight,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { ORG_INFO } from '../data/constants';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

interface ContactFormState {
  name: string;
  contact: string;
  subject: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  contact: '',
  subject: 'Загальне питання',
  message: '',
};

export default function ContactsPage() {
  const { openTelegram } = useApp();
  const { showToast } = useToast();
  const [form, setForm] = useState<ContactFormState>(INITIAL_CONTACT);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [sent, setSent] = useState(false);

  const handleChange = <K extends keyof ContactFormState>(
    field: K,
    value: ContactFormState[K]
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: ContactFormErrors = {};
    if (!form.name.trim()) newErrors.name = 'Вкажіть ваше ім’я';
    if (!form.contact.trim()) newErrors.contact = 'Вкажіть телефон або email для відповіді';
    if (!form.message.trim() || form.message.trim().length < 8) {
      newErrors.message = 'Введіть повідомлення (мінімум 8 символів)';
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSent(true);
    showToast(
      'Ваше повідомлення отримано. Координатор зв’яжеться з вами найближчим часом.',
      'success',
      'Повідомлення надіслано'
    );
  };

  return (
    <div>
      {/* Header banner */}
      <section className="bg-primary text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <Phone className="h-3.5 w-3.5" />
            Завжди на зв’язку
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            Контакти
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base leading-relaxed">
            Звертайтеся щодо отримання допомоги, волонтерства, корпоративного партнерства чи запитів від ЗМІ.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact cards */}
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Телефони
                  </p>
                  <a
                    href={ORG_INFO.phoneHref}
                    className="mt-1 block text-base font-bold text-slate-900 hover:text-primary"
                  >
                    {ORG_INFO.phone}
                  </a>
                  <a
                    href={ORG_INFO.mobileHref}
                    className="block text-sm font-medium text-slate-600 hover:text-primary"
                  >
                    {ORG_INFO.mobile} (координатор)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Електронна пошта
                  </p>
                  <a
                    href={ORG_INFO.emailHref}
                    className="mt-1 block text-base font-bold text-slate-900 hover:text-primary break-all"
                  >
                    {ORG_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Адреса офісу та складу
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {ORG_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-700">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Графік роботи
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{ORG_INFO.schedule}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">
                  Соціальні мережі та Telegram
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={openTelegram}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#2481CC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1d6fb0] transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {ORG_INFO.telegramHandle}
                  </button>
                  <a
                    href={ORG_INFO.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    Facebook
                  </a>
                  <a
                    href={ORG_INFO.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    Instagram
                  </a>
                  <a
                    href={ORG_INFO.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    <PlayCircle className="h-3.5 w-3.5" />
                    YouTube
                  </a>
                </div>
              </div>
            </div>

            {/* Feedback link block */}
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-200/70 text-amber-900">
                  <MessageSquareWarning className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-heading text-base font-bold text-amber-950">
                    Скарги та пропозиції
                  </h2>
                  <p className="mt-1 text-sm text-amber-900/90 leading-relaxed">
                    Хочете повідомити про проблему, запропонувати покращення або залишити подяку?
                  </p>
                  <Link
                    to="/feedback"
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline"
                  >
                    Перейти до форми звернення
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-2xl font-extrabold text-slate-900">
                Зв’язатися з нами
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Напишіть нам — зазвичай ми відповідаємо протягом робочого дня. Для отримання гуманітарної допомоги, будь ласка, скористайтеся{' '}
                <Link to="/help" className="font-semibold text-primary hover:underline">
                  спеціальною формою заявки
                </Link>
                .
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                    Дякуємо за звернення!
                  </h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Ваше повідомлення успішно відправлено (демо-імітація). Координатор фонду відповість за вказаним контактом.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_CONTACT);
                      setSent(false);
                    }}
                    className="mt-6 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark cursor-pointer"
                  >
                    Надіслати ще одне повідомлення
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                        Ваше ім’я <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Іван Петренко"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                          errors.name
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/15'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                        Телефон або Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.contact}
                        onChange={(e) => handleChange('contact', e.target.value)}
                        placeholder="+380... або name@email.com"
                        className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                          errors.contact
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/15'
                        }`}
                      />
                      {errors.contact && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.contact}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                      Тема звернення
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    >
                      <option value="Загальне питання">Загальне питання</option>
                      <option value="Партнерство та донорство">Партнерство та донорство</option>
                      <option value="Волонтерство">Волонтерство</option>
                      <option value="Запит від ЗМІ">Запит від ЗМІ</option>
                      <option value="Уточнення по існуючій заявці">Уточнення по існуючій заявці</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                      Повідомлення <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Опишіть ваше питання або пропозицію..."
                      className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                        errors.message
                          ? 'border-red-400 bg-red-50/40'
                          : 'border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/15'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-accent-hover transition-colors sm:w-auto cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    Надіслати повідомлення
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

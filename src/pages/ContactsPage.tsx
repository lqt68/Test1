import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  ArrowRight,
  ArrowUpRight,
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

const inputBase =
  'w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 outline-none transition-colors';
const inputOk = 'border-line-strong bg-surface focus:border-primary focus:ring-2 focus:ring-primary/10';
const inputErr = 'border-red-400 bg-red-50/40 focus:border-red-500';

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
      {/* Editorial page header */}
      <section className="bg-surface border-b border-line py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            Зв’язок із командою
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Контакти
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ink-muted sm:text-base leading-relaxed">
            Звертайтеся щодо отримання допомоги, волонтерства, корпоративного партнерства чи запитів від ЗМІ.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact list */}
          <div className="lg:col-span-5 space-y-8">
            <div className="divide-y divide-line border-y border-line">
              <div className="flex items-start gap-4 py-5">
                <Phone className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p className="text-xs font-medium text-ink-subtle">Телефони</p>
                  <a
                    href={ORG_INFO.phoneHref}
                    className="mt-1 block text-base font-bold text-ink hover:text-primary tabular-nums"
                  >
                    {ORG_INFO.phone}
                  </a>
                  <a
                    href={ORG_INFO.mobileHref}
                    className="block text-sm text-ink-muted hover:text-primary tabular-nums"
                  >
                    {ORG_INFO.mobile} (координатор)
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Mail className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p className="text-xs font-medium text-ink-subtle">Електронна пошта</p>
                  <a
                    href={ORG_INFO.emailHref}
                    className="mt-1 block text-base font-bold text-ink hover:text-primary break-all"
                  >
                    {ORG_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <MapPin className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p className="text-xs font-medium text-ink-subtle">Адреса офісу та складу</p>
                  <p className="mt-1 text-sm font-semibold text-ink">{ORG_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4 py-5">
                <Clock className="h-5 w-5 shrink-0 mt-0.5 text-primary" />
                <div>
                  <p className="text-xs font-medium text-ink-subtle">Графік роботи</p>
                  <p className="mt-1 text-sm text-ink-muted">{ORG_INFO.schedule}</p>
                </div>
              </div>

              <div className="py-5">
                <p className="text-xs font-medium text-ink-subtle mb-3">
                  Соціальні мережі та Telegram
                </p>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={openTelegram}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-semibold text-white hover:bg-primary-light transition-colors cursor-pointer"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {ORG_INFO.telegramHandle}
                  </button>
                  <a
                    href={ORG_INFO.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:bg-surface-muted"
                  >
                    Facebook <ArrowUpRight className="h-3 w-3 text-ink-subtle" />
                  </a>
                  <a
                    href={ORG_INFO.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:bg-surface-muted"
                  >
                    Instagram <ArrowUpRight className="h-3 w-3 text-ink-subtle" />
                  </a>
                  <a
                    href={ORG_INFO.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3 py-2 text-xs font-medium text-ink hover:bg-surface-muted"
                  >
                    YouTube <ArrowUpRight className="h-3 w-3 text-ink-subtle" />
                  </a>
                </div>
              </div>
            </div>

            {/* Feedback callout */}
            <div className="rounded-xl border border-line bg-surface-muted/70 p-6">
              <h2 className="font-heading text-base font-bold text-ink">
                Скарги та пропозиції
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted leading-relaxed">
                Хочете повідомити про проблему, запропонувати покращення або залишити подяку?
              </p>
              <Link
                to="/feedback"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
              >
                Перейти до форми звернення
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
              <h2 className="font-heading text-2xl font-extrabold text-ink">
                Зв’язатися з нами
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Для отримання гуманітарної допомоги, будь ласка, скористайтеся{' '}
                <Link to="/help" className="font-semibold text-primary underline decoration-primary/35 underline-offset-4">
                  спеціальною формою заявки
                </Link>
                .
              </p>

              {sent ? (
                <div className="mt-8 border-l-2 border-emerald-600 bg-emerald-50/70 p-6">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold text-sm">
                    <CheckCircle2 className="h-5 w-5" />
                    Дякуємо за звернення
                  </div>
                  <p className="mt-2 text-sm text-ink-muted">
                    Ваше повідомлення успішно відправлено (демо-імітація). Координатор відповість за вказаним контактом.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setForm(INITIAL_CONTACT);
                      setSent(false);
                    }}
                    className="mt-5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-light cursor-pointer"
                  >
                    Надіслати ще одне повідомлення
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-ink">
                        Ваше ім’я <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        placeholder="Іван Петренко"
                        className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                          <AlertCircle className="h-3.5 w-3.5" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="mb-1.5 block text-sm font-medium text-ink">
                        Телефон або Email <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        value={form.contact}
                        onChange={(e) => handleChange('contact', e.target.value)}
                        placeholder="+380... або name@email.com"
                        className={`${inputBase} ${errors.contact ? inputErr : inputOk}`}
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
                    <label className="mb-1.5 block text-sm font-medium text-ink">
                      Тема звернення
                    </label>
                    <select
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className={`${inputBase} ${inputOk}`}
                    >
                      <option value="Загальне питання">Загальне питання</option>
                      <option value="Партнерство та донорство">Партнерство та донорство</option>
                      <option value="Волонтерство">Волонтерство</option>
                      <option value="Запит від ЗМІ">Запит від ЗМІ</option>
                      <option value="Уточнення по існуючій заявці">Уточнення по існуючій заявці</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-medium text-ink">
                      Повідомлення <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      rows={5}
                      value={form.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="Опишіть ваше питання або пропозицію..."
                      className={`${inputBase} ${errors.message ? inputErr : inputOk}`}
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
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors sm:w-auto cursor-pointer"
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

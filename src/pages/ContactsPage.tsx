import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  Send,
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
  consent: boolean;
}

type ContactFormErrors = Partial<Record<keyof ContactFormState, string>>;

const SUBJECTS = [
  'Питання',
  'Скарга',
  'Пропозиція',
  'Побажання',
  'Повідомлення про проблему',
];

const INITIAL_CONTACT: ContactFormState = {
  name: '',
  contact: '',
  subject: SUBJECTS[0],
  message: '',
  consent: false,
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
    if (!form.consent) newErrors.consent = 'Потрібна згода на обробку персональних даних';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setSent(true);
    showToast(
      'Це демо, повідомлення нікуди не пішло.',
      'success',
      'Форму заповнено правильно'
    );
  };

  return (
    <div>
      <section className="border-b border-slate-200 bg-white py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-3xl text-slate-900 font-bold sm:text-4xl">
            Контакти
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-600 sm:text-base leading-relaxed">
            Телефон, пошта, адреса та форма для питань, скарг і пропозицій.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-start gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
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
                <div>
                  <p className="text-xs font-semibold text-slate-500">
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
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Адреса офісу та складу
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900">
                    {ORG_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    Графік роботи
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{ORG_INFO.schedule}</p>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-5">
                <p className="text-xs font-semibold text-slate-500 mb-3">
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
                    Facebook
                  </a>
                  <a
                    href={ORG_INFO.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    Instagram
                  </a>
                  <a
                    href={ORG_INFO.socials.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
                  >
                    YouTube
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <h2 className="font-heading text-2xl font-bold text-slate-900">
                Зв’язатися з нами
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Питання, скарги та пропозиції пишіть сюди. Якщо потрібна гуманітарна допомога, заповніть{' '}
                <Link to="/help" className="font-semibold text-primary hover:underline">
                  форму заявки
                </Link>
                .
              </p>

              {sent ? (
                <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                    <CheckCircle2 className="h-8 w-8" />
                  </div>
                  <h3 className="mt-4 font-heading text-xl font-bold text-slate-900">
                    Форма працює
                  </h3>
                  <p className="mt-2 text-sm text-slate-700">
                    Це демо: повідомлення нікуди не надіслано. На готовому сайті воно потрапить до координатора.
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
                      <label htmlFor="f-name" className="mb-1.5 block text-sm font-semibold text-slate-800">
                        Ваше ім’я <span className="text-red-500">*</span>
                      </label>
                      <input
                  id="f-name"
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
                      <label htmlFor="f-contact" className="mb-1.5 block text-sm font-semibold text-slate-800">
                        Телефон або Email <span className="text-red-500">*</span>
                      </label>
                      <input
                  id="f-contact"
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
                    <label htmlFor="f-subject" className="mb-1.5 block text-sm font-semibold text-slate-800">
                      Тип звернення
                    </label>
                    <select
                  id="f-subject"
                      value={form.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                    >
                      {SUBJECTS.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="f-message" className="mb-1.5 block text-sm font-semibold text-slate-800">
                      Повідомлення <span className="text-red-500">*</span>
                    </label>
                    <textarea
                  id="f-message"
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
                  <div>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-slate-700">
                      <input
                        type="checkbox"
                        checked={form.consent}
                        onChange={(e) => handleChange('consent', e.target.checked)}
                        className="mt-1 h-4.5 w-4.5"
                      />
                      <span>
                        Даю згоду на обробку персональних даних за{' '}
                        <Link
                          to="/privacy-policy"
                          target="_blank"
                          className="font-semibold text-primary underline underline-offset-2"
                        >
                          Політикою обробки персональних даних
                        </Link>
                      </span>
                    </label>
                    {errors.consent && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-600">
                        <AlertCircle className="h-3.5 w-3.5" />
                        {errors.consent}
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

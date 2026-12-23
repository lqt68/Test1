import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  MessageSquareWarning,
  CheckCircle2,
  AlertCircle,
  Send,
  RotateCcw,
  ArrowLeft,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { useToast } from '../context/ToastContext';

const FEEDBACK_TYPES: string[] = [
  'Скарга на якість обслуговування',
  'Пропозиція щодо покращення роботи',
  'Побажання або подяка команді',
  'Повідомлення про порушення етики',
];

export default function FeedbackPage() {
  const { submitFeedback } = useApp();
  const { showToast } = useToast();

  const [type, setType] = useState<string>(FEEDBACK_TYPES[1]);
  const [text, setText] = useState<string>('');
  const [contact, setContact] = useState<string>('');
  const [anonymous, setAnonymous] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [ticketNumber, setTicketNumber] = useState<number | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim() || text.trim().length < 10) {
      setError('Будь ласка, опишіть ваше звернення (мінімум 10 символів)');
      return;
    }
    setError('');
    const num = submitFeedback({
      type,
      text,
      contact: anonymous ? 'Анонімно' : contact,
    });
    setTicketNumber(num);
    showToast(
      `Звернення №${num} прийнято та передано на розгляд відповідальній комісії.`,
      'success',
      'Звернення зареєстровано'
    );
  };

  const handleReset = () => {
    setType(FEEDBACK_TYPES[1]);
    setText('');
    setContact('');
    setAnonymous(false);
    setError('');
    setTicketNumber(null);
  };

  return (
    <div>
      {/* Header banner */}
      <section className="bg-primary text-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/contacts"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-200 hover:text-white mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Повернутися до контактів
          </Link>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-amber-300">
              <MessageSquareWarning className="h-6 w-6" />
            </div>
            <h1 className="font-heading text-3xl font-extrabold sm:text-4xl">
              Скарги та пропозиції
            </h1>
          </div>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base leading-relaxed">
            Ваш зворотний зв’язок допомагає нам працювати чесніше, швидше та краще. Кожне звернення реєструється та розглядається керівництвом фонду.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        {ticketNumber !== null ? (
          <div className="animate-fade-in-up rounded-3xl border border-emerald-200 bg-white p-8 sm:p-10 shadow-sm text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
              <CheckCircle2 className="h-9 w-9" />
            </div>
            <h2 className="mt-5 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Звернення №{ticketNumber} прийнято
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              Дякуємо за небайдужість! Ваше повідомлення типу «{type}» передано на розгляд відповідальній особі (демо-режим).
            </p>
            {!anonymous && contact.trim() && (
              <p className="mt-2 text-xs text-slate-500">
                Відповідь буде надіслано на контакт:{' '}
                <strong className="text-slate-700">{contact}</strong>
              </p>
            )}
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3 text-sm font-bold text-white hover:bg-primary-dark cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Залишити ще одне звернення
              </button>
              <Link
                to="/"
                className="inline-flex items-center rounded-xl border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                На головну
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-6"
            noValidate
          >
            <div>
              <label className="mb-2.5 block text-sm font-semibold text-slate-800">
                Тип звернення
              </label>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {FEEDBACK_TYPES.map((item) => {
                  const selected = type === item;
                  return (
                    <label
                      key={item}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3.5 py-3 text-sm font-medium transition-colors ${
                        selected
                          ? 'border-primary bg-primary-soft text-primary'
                          : 'border-slate-200 bg-slate-50/70 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      <input
                        type="radio"
                        name="feedbackType"
                        value={item}
                        checked={selected}
                        onChange={() => setType(item)}
                        className="h-4 w-4 border-slate-300 text-primary focus:ring-primary"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Текст звернення <span className="text-red-500">*</span>
              </label>
              <textarea
                rows={5}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Детально опишіть ситуацію, вашу пропозицію або побажання..."
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm outline-none transition-colors ${
                  error
                    ? 'border-red-400 bg-red-50/40'
                    : 'border-slate-300 focus:border-primary focus:ring-2 focus:ring-primary/15'
                }`}
              />
              {error && (
                <p className="mt-1.5 flex items-center gap-1 text-xs text-red-600">
                  <AlertCircle className="h-3.5 w-3.5" />
                  {error}
                </p>
              )}
            </div>

            <div className="space-y-3">
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <span>Надіслати звернення анонімно</span>
              </label>

              {!anonymous && (
                <div>
                  <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                    Контакт для зворотного зв’язку{' '}
                    <span className="text-xs font-normal text-slate-400">(необов’язково)</span>
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Телефон, email або Telegram"
                    className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/15"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-slate-500">
                Усі звернення фіксуються в журналі внутрішнього контролю.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-accent-hover transition-colors cursor-pointer"
              >
                <Send className="h-4 w-4" />
                Відправити звернення
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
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
      {/* Editorial page header */}
      <section className="bg-surface border-b border-line py-10 sm:py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/contacts"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-subtle hover:text-primary mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Повернутися до контактів
          </Link>
          <h1 className="font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Скарги та пропозиції
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ink-muted sm:text-base leading-relaxed">
            Ваш зворотний зв’язок допомагає нам працювати чесніше та краще. Кожне звернення реєструється та розглядається керівництвом фонду.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        {ticketNumber !== null ? (
          <div className="animate-fade-in-up rounded-xl border border-line bg-surface p-8 sm:p-10">
            <div className="flex items-center gap-2 text-emerald-700 text-xs font-semibold uppercase tracking-wider">
              <CheckCircle2 className="h-5 w-5" />
              Зареєстровано
            </div>
            <h2 className="mt-4 font-heading text-2xl font-extrabold text-ink sm:text-3xl">
              Звернення №{ticketNumber} прийнято
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Дякуємо за небайдужість! Ваше повідомлення типу «{type}» передано на розгляд відповідальній особі (демо-режим).
            </p>
            {!anonymous && contact.trim() && (
              <p className="mt-2 text-xs text-ink-subtle">
                Відповідь буде надіслано на контакт:{' '}
                <strong className="text-ink">{contact}</strong>
              </p>
            )}
            <div className="mt-7 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-light cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Залишити ще одне звернення
              </button>
              <Link
                to="/"
                className="inline-flex items-center rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:bg-surface-muted"
              >
                На головну
              </Link>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="rounded-xl border border-line bg-surface p-6 sm:p-8 space-y-6"
            noValidate
          >
            <div>
              <label className="mb-2.5 block text-sm font-medium text-ink">
                Тип звернення
              </label>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {FEEDBACK_TYPES.map((item) => {
                  const selected = type === item;
                  return (
                    <label
                      key={item}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm font-medium transition-colors ${
                        selected
                          ? 'border-primary bg-primary-soft text-primary'
                          : 'border-line bg-canvas text-ink-muted hover:border-line-strong hover:text-ink'
                      }`}
                    >
                      <input
                        type="radio"
                        name="feedbackType"
                        value={item}
                        checked={selected}
                        onChange={() => setType(item)}
                        className="h-4 w-4 accent-primary"
                      />
                      <span>{item}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-ink">
                Текст звернення <span className="text-red-600">*</span>
              </label>
              <textarea
                rows={5}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (error) setError('');
                }}
                placeholder="Детально опишіть ситуацію, вашу пропозицію або побажання..."
                className={`w-full rounded-lg border px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle/70 outline-none transition-colors ${
                  error
                    ? 'border-red-400 bg-red-50/40'
                    : 'border-line-strong bg-surface focus:border-primary focus:ring-2 focus:ring-primary/10'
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
              <label className="flex cursor-pointer items-center gap-2.5 text-sm text-ink-muted">
                <input
                  type="checkbox"
                  checked={anonymous}
                  onChange={(e) => setAnonymous(e.target.checked)}
                  className="h-4 w-4 rounded border-line-strong accent-primary"
                />
                <span>Надіслати звернення анонімно</span>
              </label>

              {!anonymous && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-ink">
                    Контакт для зворотного зв’язку{' '}
                    <span className="text-xs font-normal text-ink-subtle">(необов’язково)</span>
                  </label>
                  <input
                    type="text"
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    placeholder="Телефон, email або Telegram"
                    className="w-full rounded-lg border border-line-strong bg-surface px-3.5 py-2.5 text-sm text-ink outline-none focus:border-primary focus:ring-2 focus:ring-primary/10"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-col items-stretch justify-between gap-3 border-t border-line pt-5 sm:flex-row sm:items-center">
              <p className="text-xs text-ink-subtle">
                Усі звернення фіксуються в журналі внутрішнього контролю.
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer"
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

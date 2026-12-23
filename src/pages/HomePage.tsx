import { useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import {
  X,
  ArrowRight,
  ArrowUpRight,
  ShoppingBasket,
  HeartHandshake,
  Truck,
  Hammer,
  Baby,
  Building2,
  Phone,
  Mail,
  Send,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ORG_INFO } from '../data/constants';
import { DIRECTIONS, GALLERY_ITEMS, NEWS_ITEMS } from '../data/mockContent';
import { useApp } from '../context/AppContext';
import SafeImage from '../components/ui/SafeImage';
import Modal from '../components/ui/Modal';
import type { DirectionIconName, NewsItem } from '../types';

const ICON_MAP: Record<DirectionIconName, ComponentType<{ className?: string }>> = {
  ShoppingBasket,
  HeartHandshake,
  Truck,
  Hammer,
  Baby,
  Building2,
};

export default function HomePage() {
  const { bannerDismissed, dismissBanner, openTelegram } = useApp();
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const activePhoto = galleryIndex !== null ? GALLERY_ITEMS[galleryIndex] : null;

  const showPrevPhoto = () => {
    setGalleryIndex((prev) =>
      prev === null ? null : prev === 0 ? GALLERY_ITEMS.length - 1 : prev - 1
    );
  };

  const showNextPhoto = () => {
    setGalleryIndex((prev) =>
      prev === null ? null : prev === GALLERY_ITEMS.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <div>
      {/* 1. Банер важливих оголошень */}
      {!bannerDismissed && (
        <div className="bg-primary-dark text-white border-b border-white/10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3 text-xs sm:text-sm min-w-0">
              <span className="h-2 w-2 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <p className="leading-snug text-slate-100">
                <span>Увага! Відкрито збір заявок на продуктові набори для Харківської області</span>{' '}
                <Link
                  to="/help?category=Продукти%20харчування"
                  className="inline-flex items-center gap-1 font-semibold text-white underline decoration-white/40 underline-offset-4 hover:decoration-white ml-1.5 whitespace-nowrap"
                >
                  Подати заявку
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </p>
            </div>
            <button
              type="button"
              onClick={dismissBanner}
              className="shrink-0 rounded-md p-1 text-slate-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
              aria-label="Закрити оголошення"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Hero-блок (редакційний світлий спліт) */}
      <section className="bg-canvas border-b border-line">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 animate-fade-in-up">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                {ORG_INFO.fullName} · ЄДРПОУ {ORG_INFO.edrpou}
              </p>

              <h1 className="mt-5 font-heading text-4xl font-extrabold tracking-tight text-ink sm:text-[52px] leading-[1.06]">
                Поруч із тими, кому зараз потрібна опора
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-ink-muted sm:text-[17px]">
                {ORG_INFO.mission} Подайте заявку онлайн — наші координатори опрацюють звернення та повідомлять про кожен етап доставки.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  to="/help"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
                >
                  Звернутися за допомогою
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <button
                  type="button"
                  onClick={openTelegram}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 py-3 text-sm font-semibold text-ink hover:bg-surface-muted transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4 text-primary" />
                  Перейти в Telegram-бот
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure>
                <SafeImage
                  src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1100&q=80"
                  alt="Волонтери БФ «Опора» готують гуманітарну допомогу"
                  fallbackTitle="Команда БФ «Опора»"
                  fallbackSubtitle="Щоденна гуманітарна допомога громадам України"
                  className="aspect-[16/10] w-full rounded-lg border border-line object-cover"
                />
                <figcaption className="mt-2.5 flex items-center justify-between gap-4 text-xs text-ink-subtle">
                  <span>Сортування зимових продуктових наборів перед відправкою в громади</span>
                  <span className="shrink-0 tabular-nums">Грудень 2026</span>
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Metrics ledger strip */}
          <div className="mt-12 grid grid-cols-1 divide-y divide-line border-t border-line pt-8 sm:grid-cols-3 sm:divide-y-0 sm:divide-x">
            <div className="pb-5 sm:pb-0 sm:pr-8">
              <p className="font-heading text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
                1 420
              </p>
              <p className="mt-1 text-sm text-ink-muted">виконаних заявок із підтвердженням</p>
            </div>
            <div className="py-5 sm:py-0 sm:px-8">
              <p className="font-heading text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
                4 850
              </p>
              <p className="mt-1 text-sm text-ink-muted">людей отримали адресну підтримку</p>
            </div>
            <div className="pt-5 sm:pt-0 sm:pl-8">
              <p className="font-heading text-3xl font-extrabold text-primary tabular-nums sm:text-4xl">
                12
              </p>
              <p className="mt-1 text-sm text-ink-muted">областей із регулярними маршрутами</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Напрямки діяльності */}
      <section className="bg-surface py-16 sm:py-20 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Напрямки діяльності
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
                Оберіть напрямок, щоб одразу відкрити форму заявки з потрібною категорією.
              </p>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4 shrink-0"
            >
              Результати роботи
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 border-t border-l border-line sm:grid-cols-2 lg:grid-cols-3">
            {DIRECTIONS.map((item, idx) => {
              const IconComp = ICON_MAP[item.icon];
              return (
                <Link
                  key={item.id}
                  to={`/help?category=${encodeURIComponent(item.category)}`}
                  className="group flex flex-col justify-between border-r border-b border-line bg-surface p-6 sm:p-7 transition-colors hover:bg-canvas"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <IconComp className="h-5 w-5 text-primary" />
                      <span className="text-xs font-medium text-ink-subtle tabular-nums">
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="mt-6 font-heading text-lg font-bold text-ink group-hover:text-primary transition-colors">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                  <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-primary">
                    Подати заявку
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Актуальні новини */}
      <section className="bg-canvas py-16 sm:py-20 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Актуальні новини
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
                Останні гуманітарні виїзди, завершені програми та звітні оновлення.
              </p>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
            {NEWS_ITEMS.map((news) => (
              <article key={news.id} className="group flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedNews(news)}
                  className="overflow-hidden rounded-lg border border-line bg-surface-muted text-left cursor-pointer"
                >
                  <SafeImage
                    src={news.image}
                    alt={news.title}
                    fallbackTitle={news.category}
                    fallbackSubtitle={news.date}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="mt-4 flex flex-1 flex-col">
                  <p className="text-xs font-medium text-ink-subtle tabular-nums">
                    {news.category} · {news.date}
                  </p>
                  <h3 className="mt-2 font-heading text-lg font-bold text-ink leading-snug">
                    <button
                      type="button"
                      onClick={() => setSelectedNews(news)}
                      className="text-left hover:text-primary transition-colors cursor-pointer"
                    >
                      {news.title}
                    </button>
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {news.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedNews(news)}
                    className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-primary hover:underline underline-offset-4 cursor-pointer"
                  >
                    Читати далі
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Фотогалерея */}
      <section className="bg-surface py-16 sm:py-20 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Фотогалерея
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-ink-muted sm:text-base">
                Документальні кадри роботи складів, логістики та волонтерських екіпажів.
              </p>
            </div>
            <span className="text-xs text-ink-subtle">Натисніть на кадр для збільшення</span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setGalleryIndex(index)}
                className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-lg cursor-pointer"
              >
                <div className="overflow-hidden rounded-lg border border-line bg-surface-muted">
                  <SafeImage
                    src={photo.image}
                    alt={photo.title}
                    fallbackTitle={photo.title}
                    fallbackSubtitle={`${photo.location} · ${photo.date}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <p className="mt-3 text-sm font-semibold text-ink group-hover:text-primary transition-colors">
                  {photo.title}
                </p>
                <p className="mt-0.5 text-xs text-ink-subtle tabular-nums">
                  {photo.location} · {photo.date}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Контактний блок */}
      <section className="bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl leading-tight">
                Потрібна консультація або термінова підтримка?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                Оператори щодня приймають звернення телефоном, у Telegram-боті та на електронну пошту.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/help"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
                >
                  Звернутися за допомогою
                </Link>
                <Link
                  to="/contacts"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-line-strong bg-surface px-5 py-2.5 text-sm font-semibold text-ink hover:bg-surface-muted transition-colors"
                >
                  Усі контакти
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 divide-y divide-line border-y border-line">
              <a
                href={ORG_INFO.phoneHref}
                className="flex items-center justify-between gap-4 py-5 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-subtle">Телефон гарячої лінії</p>
                    <p className="text-base font-bold text-ink tabular-nums group-hover:text-primary transition-colors">
                      {ORG_INFO.phone}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-xs text-ink-subtle shrink-0">
                  Щодня 08:00–21:00
                </span>
              </a>

              <button
                type="button"
                onClick={openTelegram}
                className="flex w-full items-center justify-between gap-4 py-5 text-left group cursor-pointer"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Send className="h-5 w-5 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-subtle">Telegram-бот</p>
                    <p className="text-base font-bold text-ink group-hover:text-primary transition-colors">
                      {ORG_INFO.telegramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-ink-subtle group-hover:text-primary shrink-0" />
              </button>

              <a
                href={ORG_INFO.emailHref}
                className="flex items-center justify-between gap-4 py-5 group"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <Mail className="h-5 w-5 text-primary shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-ink-subtle">Електронна пошта</p>
                    <p className="text-base font-bold text-ink break-all group-hover:text-primary transition-colors">
                      {ORG_INFO.email}
                    </p>
                  </div>
                </div>
                <span className="hidden sm:inline text-xs text-ink-subtle shrink-0">
                  Для запитів і партнерів
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* News modal */}
      <Modal
        isOpen={Boolean(selectedNews)}
        onClose={() => setSelectedNews(null)}
        title={selectedNews?.title || ''}
        subtitle={
          selectedNews ? `${selectedNews.category} · ${selectedNews.date}` : ''
        }
        maxWidth="max-w-2xl"
        footer={
          <>
            <button
              type="button"
              onClick={() => setSelectedNews(null)}
              className="rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-ink hover:bg-surface-muted cursor-pointer"
            >
              Закрити
            </button>
            <Link
              to="/help"
              onClick={() => setSelectedNews(null)}
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
            >
              Звернутися за допомогою
            </Link>
          </>
        }
      >
        {selectedNews && (
          <div className="space-y-5">
            <SafeImage
              src={selectedNews.image}
              alt={selectedNews.title}
              fallbackTitle={selectedNews.category}
              fallbackSubtitle={selectedNews.date}
              className="aspect-[16/9] w-full rounded-lg border border-line object-cover"
            />
            <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
              {selectedNews.content.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* Gallery lightbox modal */}
      <Modal
        isOpen={Boolean(activePhoto)}
        onClose={() => setGalleryIndex(null)}
        title={activePhoto?.title || ''}
        subtitle={
          activePhoto ? `${activePhoto.location} · ${activePhoto.date}` : ''
        }
        maxWidth="max-w-4xl"
        footer={
          <div className="flex w-full items-center justify-between">
            <span className="text-xs font-medium text-ink-subtle tabular-nums">
              Фото {(galleryIndex ?? 0) + 1} з {GALLERY_ITEMS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrevPhoto}
                className="inline-flex items-center gap-1 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink hover:bg-surface-muted cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Попереднє
              </button>
              <button
                type="button"
                onClick={showNextPhoto}
                className="inline-flex items-center gap-1 rounded-lg bg-primary px-3.5 py-2 text-sm font-medium text-white hover:bg-primary-light cursor-pointer"
              >
                Наступне
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        }
      >
        {activePhoto && (
          <SafeImage
            src={activePhoto.image}
            alt={activePhoto.title}
            fallbackTitle={activePhoto.title}
            fallbackSubtitle={`${activePhoto.location} · ${activePhoto.date}`}
            className="aspect-[16/10] w-full rounded-lg border border-line object-cover"
          />
        )}
      </Modal>
    </div>
  );
}

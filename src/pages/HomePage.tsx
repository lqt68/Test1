import { useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import {
  Megaphone,
  X,
  ArrowRight,
  Send,
  ShoppingBasket,
  HeartHandshake,
  Truck,
  Hammer,
  Baby,
  Building2,
  Calendar,
  Phone,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Clock,
  CheckCircle2,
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
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 text-sm text-amber-950 min-w-0">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-amber-200/70 text-amber-800">
                <Megaphone className="h-4 w-4" />
              </span>
              <p className="font-medium leading-snug">
                <span>Увага! Відкрито збір заявок на продуктові набори для Харківської області</span>{' '}
                <Link
                  to="/help?category=Продукти%20харчування"
                  className="inline-flex items-center gap-1 font-bold text-primary underline decoration-primary/40 underline-offset-2 hover:decoration-primary ml-1 whitespace-nowrap"
                >
                  Подати заявку
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </p>
            </div>
            <button
              type="button"
              onClick={dismissBanner}
              className="shrink-0 rounded-lg p-1 text-amber-700 hover:bg-amber-200/60 hover:text-amber-950 transition-colors cursor-pointer"
              aria-label="Закрити оголошення"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      )}

      {/* 2. Hero-блок */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white">
        <div
          className="pointer-events-none absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              'radial-gradient(circle at 20% 25%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 70%, #ffffff 1px, transparent 1px)',
            backgroundSize: '36px 36px',
          }}
        />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-100">
              <ShieldCheck className="h-4 w-4 text-amber-300" />
              Офіційна благодійна організація • Працюємо по всій Україні
            </span>

            <h1 className="mt-5 font-heading text-3xl font-extrabold tracking-tight sm:text-5xl leading-[1.12]">
              Поруч із тими, кому зараз потрібна <span className="text-amber-300">опора</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-sky-100 sm:text-lg">
              {ORG_INFO.mission} Подайте заявку онлайн за 3 хвилини — наші координатори оперативно опрацюють звернення та повідомлять про статус.
            </p>

            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <Link
                to="/help"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-accent px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-slate-950/25 hover:bg-accent-hover transition-colors"
              >
                Звернутися за допомогою
                <ArrowRight className="h-5 w-5" />
              </Link>
              <button
                type="button"
                onClick={openTelegram}
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-base font-semibold text-white backdrop-blur-xs hover:bg-white/20 transition-colors cursor-pointer"
              >
                <Send className="h-4.5 w-4.5" />
                Перейти в Telegram-бот
              </button>
            </div>

            <div className="mt-9 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/15 pt-6 text-sm text-sky-100">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-300" />
                <span><strong className="text-white">1 420</strong> виконаних заявок</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-300" />
                <span><strong className="text-white">4 850</strong> людей підтримано</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4.5 w-4.5 text-emerald-300" />
                <span><strong className="text-white">12</strong> областей</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-white/10 p-2.5 shadow-2xl backdrop-blur-xs">
              <SafeImage
                src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&w=1000&q=80"
                alt="Волонтери БФ «Опора» готують гуманітарну допомогу"
                fallbackTitle="Команда БФ «Опора»"
                fallbackSubtitle="Щоденна гуманітарна допомога громадам України"
                className="aspect-[4/3] w-full rounded-2xl object-cover"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl bg-white/95 p-4 text-slate-900 shadow-lg">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                      Прозорий процес
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-slate-900">
                      Кожна заявка отримує номер і трекінг статусу
                    </p>
                  </div>
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                    <Clock className="h-5 w-5" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Напрямки діяльності */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Як ми допомагаємо
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Напрямки діяльності
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Оберіть потрібну категорію, щоб одразу перейти до форми подання заявки з обраним напрямком.
              </p>
            </div>
            <Link
              to="/achievements"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-light transition-colors shrink-0"
            >
              Результати роботи
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {DIRECTIONS.map((item) => {
              const IconComp = ICON_MAP[item.icon];
              return (
                <Link
                  key={item.id}
                  to={`/help?category=${encodeURIComponent(item.category)}`}
                  className="group flex flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6 transition-all hover:border-primary/30 hover:bg-white hover:shadow-lg hover:shadow-primary/5"
                >
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.color} transition-transform group-hover:scale-105`}
                  >
                    <IconComp className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-heading text-lg font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Подати заявку
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Актуальні новини */}
      <section className="py-16 sm:py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Події та звіти
            </span>
            <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Актуальні новини
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              Останні гуманітарні виїзди, завершені збори та важливі оновлення від нашої команди.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {NEWS_ITEMS.map((news) => (
              <article
                key={news.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="relative overflow-hidden">
                  <SafeImage
                    src={news.image}
                    alt={news.title}
                    fallbackTitle={news.category}
                    fallbackSubtitle={news.date}
                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-105"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                    {news.category}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {news.date}
                  </div>
                  <h3 className="mt-2.5 font-heading text-lg font-bold text-slate-900 leading-snug">
                    {news.title}
                  </h3>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                    {news.excerpt}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedNews(news)}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-sm font-bold text-primary hover:text-accent transition-colors cursor-pointer"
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
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Живі кадри
              </span>
              <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Фотогалерея
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
                Щоденна робота наших складів, логістики та волонтерів у громадах України.
              </p>
            </div>
            <span className="text-xs font-medium text-slate-500">
              Натисніть на фото для перегляду
            </span>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setGalleryIndex(index)}
                className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-primary cursor-pointer"
              >
                <SafeImage
                  src={photo.image}
                  alt={photo.title}
                  fallbackTitle={photo.title}
                  fallbackSubtitle={`${photo.location} • ${photo.date}`}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/80 via-slate-950/40 to-transparent p-4 pt-10 text-white">
                  <p className="text-sm font-semibold leading-snug">{photo.title}</p>
                  <p className="mt-0.5 text-xs text-slate-200">
                    {photo.location} • {photo.date}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Контактний блок */}
      <section className="py-16 bg-primary-soft border-t border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl bg-white p-6 sm:p-10 shadow-sm border border-slate-200">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-accent">
                  Швидкий зв’язок
                </span>
                <h2 className="mt-2 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                  Потрібна консультація або термінова підтримка?
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  Наші оператори щодня приймають звернення за телефоном, у Telegram-боті та на електронну пошту.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/help"
                    className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
                  >
                    Звернутися за допомогою
                  </Link>
                  <Link
                    to="/contacts"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
                  >
                    Усі контакти
                  </Link>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:col-span-7">
                <a
                  href={ORG_INFO.phoneHref}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:border-primary/40 hover:bg-white transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Телефон
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">{ORG_INFO.phone}</p>
                  <p className="mt-1 text-xs text-slate-500">Щодня 08:00–21:00</p>
                </a>

                <button
                  type="button"
                  onClick={openTelegram}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 text-left hover:border-sky-400 hover:bg-white transition-colors cursor-pointer"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2481CC] text-white">
                    <Send className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Telegram
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900">
                    {ORG_INFO.telegramHandle}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Швидкі сповіщення</p>
                </button>

                <a
                  href={ORG_INFO.emailHref}
                  className="flex flex-col rounded-2xl border border-slate-200 bg-slate-50 p-5 hover:border-primary/40 hover:bg-white transition-colors"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <p className="mt-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Email
                  </p>
                  <p className="mt-1 text-sm font-bold text-slate-900 break-all">
                    {ORG_INFO.email}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Для запитів і партнерів</p>
                </a>
              </div>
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
          selectedNews ? `${selectedNews.category} • ${selectedNews.date}` : ''
        }
        maxWidth="max-w-2xl"
        footer={
          <>
            <button
              type="button"
              onClick={() => setSelectedNews(null)}
              className="rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
            >
              Закрити
            </button>
            <Link
              to="/help"
              onClick={() => setSelectedNews(null)}
              className="inline-flex items-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-white hover:bg-accent-hover"
            >
              Звернутися за допомогою
            </Link>
          </>
        }
      >
        {selectedNews && (
          <div className="space-y-4">
            <SafeImage
              src={selectedNews.image}
              alt={selectedNews.title}
              fallbackTitle={selectedNews.category}
              fallbackSubtitle={selectedNews.date}
              className="aspect-[16/9] w-full rounded-xl object-cover"
            />
            <div className="space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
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
          activePhoto ? `${activePhoto.location} • ${activePhoto.date}` : ''
        }
        maxWidth="max-w-4xl"
        footer={
          <div className="flex w-full items-center justify-between">
            <span className="text-xs font-medium text-slate-500">
              Фото {(galleryIndex ?? 0) + 1} з {GALLERY_ITEMS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={showPrevPhoto}
                className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
                Попереднє
              </button>
              <button
                type="button"
                onClick={showNextPhoto}
                className="inline-flex items-center gap-1 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-white hover:bg-primary-dark cursor-pointer"
              >
                Наступне
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        }
      >
        {activePhoto && (
          <div className="space-y-3">
            <SafeImage
              src={activePhoto.image}
              alt={activePhoto.title}
              fallbackTitle={activePhoto.title}
              fallbackSubtitle={`${activePhoto.location} • ${activePhoto.date}`}
              className="aspect-[16/10] w-full rounded-xl object-cover"
            />
            <div className="flex items-center gap-2 text-sm text-slate-600">
              <MapPin className="h-4 w-4 text-accent" />
              <span>{activePhoto.location}</span>
              <span>•</span>
              <span>{activePhoto.date}</span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

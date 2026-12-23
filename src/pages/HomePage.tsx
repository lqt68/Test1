import { useState } from 'react';
import { Link } from 'react-router-dom';
import { X, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { ORG_INFO } from '../data/constants';
import { DIRECTIONS, GALLERY_ITEMS, NEWS_ITEMS } from '../data/mockContent';
import { useApp } from '../context/AppContext';
import SafeImage from '../components/ui/SafeImage';
import Modal from '../components/ui/Modal';

const REQUEST_STEPS = [
  {
    title: 'Ви заповнюєте форму',
    text: 'Потрібні контакти, населений пункт і короткий опис того, що сталося.',
  },
  {
    title: 'Заявка отримує номер',
    text: 'Номер, дата і статус «Отримано» з’являються одразу після відправлення.',
  },
  {
    title: 'Координатор зв’язується з вами',
    text: 'Уточнює деталі телефоном або в Telegram і погоджує доставку чи виїзд.',
  },
];

export default function HomePage() {
  const { bannerDismissed, dismissBanner, openTelegram } = useApp();
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);

  const activePhoto = galleryIndex !== null ? GALLERY_ITEMS[galleryIndex] : null;
  const [leadNews, ...otherNews] = NEWS_ITEMS.slice(0, 4);

  const shiftPhoto = (step: number) => {
    setGalleryIndex((prev) =>
      prev === null ? null : (prev + step + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  };

  return (
    <div>
      {!bannerDismissed && (
        <div className="border-b border-amber-200 bg-amber-50">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2.5 sm:px-6 lg:px-8">
            <p className="text-sm font-medium leading-snug text-amber-950">
              Приймаємо заявки на продуктові набори для Харківської області.{' '}
              <Link
                to="/help?category=Продукти%20харчування"
                className="font-bold text-primary underline underline-offset-2"
              >
                Подати заявку
              </Link>
            </p>
            <button
              type="button"
              onClick={dismissBanner}
              className="shrink-0 cursor-pointer rounded-lg p-2 text-amber-800 transition-colors hover:bg-amber-100"
              aria-label="Закрити оголошення"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      <section className="bg-primary text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
          <div className="lg:col-span-7">
            <h1 className="text-4xl font-bold leading-[1.08] sm:text-6xl">
              Поруч із тими, кому зараз потрібна опора
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-sky-100">
              {ORG_INFO.mission}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
              <Link
                to="/help"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-7 py-4 text-base font-bold text-white transition-colors hover:bg-accent-hover"
              >
                Звернутися за допомогою
              </Link>
              <button
                type="button"
                onClick={openTelegram}
                className="cursor-pointer py-2 text-base font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
              >
                Написати в Telegram-бот
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 lg:border-l lg:border-white/20 lg:pl-12">
            <h2 className="text-xl font-bold">Що буде після заявки</h2>
            <ol className="mt-5 divide-y divide-white/20 border-y border-white/20">
              {REQUEST_STEPS.map((step, index) => (
                <li key={step.title} className="flex gap-5 py-5">
                  <span className="w-5 shrink-0 text-2xl font-bold leading-none text-amber-300">
                    {index + 1}
                  </span>
                  <div>
                    <p className="font-bold leading-snug">{step.title}</p>
                    <p className="mt-1 text-sm leading-relaxed text-sky-100">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
          <div className="lg:col-span-4">
            <h2 className="text-3xl font-bold text-slate-900">Напрямки діяльності</h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Оберіть напрямок, і форма заявки відкриється з уже позначеним типом допомоги.
            </p>
            <Link
              to="/achievements"
              className="mt-5 inline-block text-base font-semibold text-primary underline underline-offset-4"
            >
              Що вже зроблено
            </Link>
          </div>

          <ul className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
            {DIRECTIONS.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/help?category=${encodeURIComponent(item.category)}`}
                  className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 sm:grid-cols-[14rem_1fr_auto]"
                >
                  <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-primary">
                    {item.title}
                  </h3>
                  <p className="col-start-1 text-sm leading-relaxed text-slate-600 sm:col-start-2">
                    {item.description}
                  </p>
                  <ArrowRight
                    className="col-start-2 row-span-2 row-start-1 h-5 w-5 text-slate-400 transition-colors group-hover:text-accent sm:col-start-3 sm:row-span-1"
                    aria-hidden="true"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-slate-200 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="text-3xl font-bold text-slate-900">Новини</h2>
            <Link
              to="/news"
              className="text-base font-semibold text-primary underline underline-offset-4"
            >
              Усі новини
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            <Link to={`/news/${leadNews.id}`} className="group lg:col-span-7">
              <SafeImage
                src={leadNews.image}
                alt=""
                fallbackTitle={leadNews.category}
                className="aspect-[16/9] w-full rounded-2xl object-cover"
              />
              <p className="mt-4 text-sm text-slate-500">{leadNews.date}</p>
              <h3 className="mt-1 text-2xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                {leadNews.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">{leadNews.excerpt}</p>
            </Link>

            <ul className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-5 lg:self-start">
              {otherNews.map((news) => (
                <li key={news.id}>
                  <Link to={`/news/${news.id}`} className="group block py-6">
                    <p className="text-sm text-slate-500">{news.date}</p>
                    <h3 className="mt-1 text-lg font-bold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                      {news.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{news.excerpt}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-slate-900">Фотогалерея</h2>
          <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-3 lg:gap-x-6">
            {GALLERY_ITEMS.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setGalleryIndex(index)}
                className="group flex cursor-pointer flex-col text-left"
              >
                <SafeImage
                  src={photo.image}
                  alt=""
                  fallbackTitle={photo.location}
                  className="aspect-[4/3] w-full rounded-xl object-cover"
                />
                <span className="mt-3 text-sm font-semibold leading-snug text-slate-900 transition-colors group-hover:text-primary">
                  {photo.title}
                </span>
                <span className="mt-1 text-xs text-slate-500">
                  {photo.location}, {photo.date.toLowerCase()}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-primary-soft py-14">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-start lg:gap-12 lg:px-8">
          <div className="lg:col-span-5">
            <h2 className="text-3xl font-bold leading-tight text-slate-900">
              Не знаєте, що вказати в заявці?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Зателефонуйте або напишіть. Оператор допоможе заповнити форму.
            </p>
            <Link
              to="/contacts"
              className="mt-6 inline-flex rounded-xl bg-primary px-6 py-3 text-base font-bold text-white transition-colors hover:bg-primary-dark"
            >
              Зв’язатися з нами
            </Link>
          </div>

          <dl className="divide-y divide-primary/15 border-y border-primary/15 lg:col-span-7">
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="text-sm text-slate-600">Телефон</dt>
              <dd>
                <a href={ORG_INFO.phoneHref} className="text-lg font-bold text-primary">
                  {ORG_INFO.phone}
                </a>
                <span className="block text-sm text-slate-600">Щодня 08:00–21:00</span>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="text-sm text-slate-600">Telegram-бот</dt>
              <dd>
                <button
                  type="button"
                  onClick={openTelegram}
                  className="cursor-pointer text-lg font-bold text-primary"
                >
                  {ORG_INFO.telegramHandle}
                </button>
              </dd>
            </div>
            <div className="grid gap-1 py-4 sm:grid-cols-[9rem_1fr]">
              <dt className="text-sm text-slate-600">Email</dt>
              <dd>
                <a href={ORG_INFO.emailHref} className="text-lg font-bold text-primary">
                  {ORG_INFO.email}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <Modal
        isOpen={Boolean(activePhoto)}
        onClose={() => setGalleryIndex(null)}
        title={activePhoto?.title || ''}
        subtitle={activePhoto ? `${activePhoto.location}, ${activePhoto.date.toLowerCase()}` : ''}
        maxWidth="max-w-4xl"
        footer={
          <div className="flex w-full items-center justify-between">
            <span className="text-sm text-slate-500">
              {(galleryIndex ?? 0) + 1} з {GALLERY_ITEMS.length}
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => shiftPhoto(-1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                <ChevronLeft className="h-4 w-4" />
                Попереднє
              </button>
              <button
                type="button"
                onClick={() => shiftPhoto(1)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl bg-primary px-3.5 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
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
            key={activePhoto.id}
            src={activePhoto.image}
            alt={activePhoto.title}
            fallbackTitle={activePhoto.title}
            className="aspect-[16/10] w-full rounded-xl object-cover"
          />
        )}
      </Modal>
    </div>
  );
}

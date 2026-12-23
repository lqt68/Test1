import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, ArrowRight } from 'lucide-react';
import { ACHIEVEMENT_STATS, PROJECTS, VIDEO_REPORTS } from '../data/mockContent';
import SafeImage from '../components/ui/SafeImage';
import Modal from '../components/ui/Modal';
import type { VideoReport } from '../types';

export default function AchievementsPage() {
  const [activeVideo, setActiveVideo] = useState<VideoReport | null>(null);

  return (
    <div>
      {/* Editorial page header */}
      <section className="bg-surface border-b border-line py-10 sm:py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
            Звітність і результати
          </p>
          <h1 className="mt-2 font-heading text-3xl font-extrabold text-ink sm:text-4xl">
            Попередні досягнення
          </h1>
          <p className="mt-2.5 max-w-2xl text-sm text-ink-muted sm:text-base leading-relaxed">
            Кожна цифра — це конкретна родина, доставлений вантаж і вчасно підтримана громада.
          </p>

          {/* Key stats ledger */}
          <div className="mt-9 grid grid-cols-1 divide-y divide-line border-t border-line pt-7 md:grid-cols-3 md:divide-y-0 md:divide-x">
            {ACHIEVEMENT_STATS.map((stat, idx) => (
              <div
                key={stat.id}
                className={`${
                  idx === 0
                    ? 'pb-5 md:pb-0 md:pr-8'
                    : idx === 1
                      ? 'py-5 md:py-0 md:px-8'
                      : 'pt-5 md:pt-0 md:pl-8'
                }`}
              >
                <p className="font-heading text-4xl font-extrabold text-primary tabular-nums sm:text-[44px] leading-none">
                  {stat.value}
                </p>
                <p className="mt-2 text-base font-bold text-ink">{stat.label}</p>
                <p className="mt-1 text-sm text-ink-subtle leading-relaxed">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Implemented projects */}
      <section className="bg-canvas py-14 sm:py-16 border-b border-line">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
            Реалізовані проєкти
          </h2>

          <div className="mt-9 grid grid-cols-1 gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article key={project.id} className="flex flex-col">
                <div className="overflow-hidden rounded-lg border border-line bg-surface-muted">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.region}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="mt-4 flex flex-1 flex-col">
                  <p className="text-xs font-medium text-ink-subtle tabular-nums">
                    {project.region} · {project.date}
                  </p>
                  <h3 className="mt-1.5 font-heading text-lg font-bold text-ink">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {project.description}
                  </p>
                  <p className="mt-4 border-l-2 border-primary pl-3 text-xs font-semibold text-ink leading-snug">
                    {project.result}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video reports */}
      <section className="bg-surface py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-9 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-ink sm:text-3xl">
                Відеозвіти
              </h2>
              <p className="mt-1.5 text-sm text-ink-muted">
                Короткі репортажі з гуманітарних виїздів та доставки допомоги.
              </p>
            </div>
            <Link
              to="/reports"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline underline-offset-4"
            >
              Переглянути фінансові звіти
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {VIDEO_REPORTS.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group flex flex-col text-left cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg border border-line bg-ink">
                  <SafeImage
                    src={video.thumbnail}
                    alt={video.title}
                    fallbackTitle={video.title}
                    fallbackSubtitle={video.duration}
                    className="aspect-video w-full object-cover opacity-90 transition-all duration-300 group-hover:scale-[1.03] group-hover:opacity-75"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/95 text-primary shadow-md transition-transform group-hover:scale-105">
                      <Play className="h-5 w-5 fill-primary ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-2.5 right-2.5 rounded-sm bg-ink/85 px-2 py-0.5 text-[11px] font-semibold text-white tabular-nums">
                    {video.duration}
                  </span>
                </div>
                <p className="mt-3 text-xs font-medium text-ink-subtle tabular-nums">
                  {video.date}
                </p>
                <h3 className="mt-1 font-heading text-base font-bold text-ink group-hover:text-primary transition-colors">
                  {video.title}
                </h3>
                <p className="mt-1.5 text-sm text-ink-muted line-clamp-2">
                  {video.summary}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video preview modal */}
      <Modal
        isOpen={Boolean(activeVideo)}
        onClose={() => setActiveVideo(null)}
        title={activeVideo?.title || ''}
        subtitle={
          activeVideo
            ? `Відеозвіт (демо-плейсхолдер) · ${activeVideo.duration} · ${activeVideo.date}`
            : ''
        }
        maxWidth="max-w-2xl"
        footer={
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-white hover:bg-primary-light cursor-pointer"
          >
            Закрити
          </button>
        }
      >
        {activeVideo && (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-lg bg-ink border border-line">
              <SafeImage
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                fallbackTitle={activeVideo.title}
                className="aspect-video w-full object-cover opacity-50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-primary shadow-lg">
                  <Play className="h-6 w-6 fill-primary ml-0.5" />
                </div>
                <p className="mt-3 text-sm font-semibold">
                  Демо-прев’ю відеозвіту ({activeVideo.duration})
                </p>
                <p className="mt-1 max-w-md text-xs text-slate-200">
                  У фінальній версії сайту тут буде вбудований YouTube-плеєр із репортажем команди.
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-ink-muted">
              {activeVideo.summary}
            </p>
            <div className="rounded-lg bg-canvas border border-line p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-ink-subtle mb-2">
                Таймкоди відеозвіту
              </p>
              <ul className="space-y-1.5 text-sm text-ink tabular-nums">
                {activeVideo.highlights.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

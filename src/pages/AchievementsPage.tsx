import { useState, type ComponentType } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  Users,
  MapPin,
  Play,
  Calendar,
  ArrowRight,
  Clock,
  Award,
} from 'lucide-react';
import { ACHIEVEMENT_STATS, PROJECTS, VIDEO_REPORTS } from '../data/mockContent';
import SafeImage from '../components/ui/SafeImage';
import Modal from '../components/ui/Modal';
import type { StatIconName, VideoReport } from '../types';

const STAT_ICONS: Record<StatIconName, ComponentType<{ className?: string }>> = {
  CheckCircle2,
  Users,
  MapPin,
};

export default function AchievementsPage() {
  const [activeVideo, setActiveVideo] = useState<VideoReport | null>(null);

  return (
    <div>
      {/* Header banner */}
      <section className="bg-primary text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-amber-300">
            <Award className="h-3.5 w-3.5" />
            Звітність і результати
          </span>
          <h1 className="mt-3 font-heading text-3xl font-extrabold sm:text-4xl">
            Попередні досягнення
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-sky-100 sm:text-base leading-relaxed">
            Кожна цифра — це конкретна родина, доставлений вантаж і вчасно підтримана громада. Ознайомтеся з результатами наших ключових програм.
          </p>
        </div>
      </section>

      {/* Key statistics */}
      <section className="-mt-8 pb-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {ACHIEVEMENT_STATS.map((stat) => {
              const Icon = STAT_ICONS[stat.icon];
              return (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-md shadow-slate-900/5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-heading text-3xl font-extrabold text-primary sm:text-4xl">
                        {stat.value}
                      </p>
                      <p className="mt-1 text-base font-bold text-slate-900">
                        {stat.label}
                      </p>
                    </div>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                  <p className="mt-3 text-sm text-slate-500 leading-relaxed">
                    {stat.note}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Implemented projects */}
      <section className="py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Кейси фонду
            </span>
            <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Реалізовані проєкти
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative">
                  <SafeImage
                    src={project.image}
                    alt={project.title}
                    fallbackTitle={project.title}
                    fallbackSubtitle={project.region}
                    className="aspect-[16/10] w-full object-cover"
                  />
                  <span className="absolute left-3.5 top-3.5 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-primary shadow-sm">
                    {project.region}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" />
                    {project.date}
                  </div>
                  <h3 className="mt-2 font-heading text-lg font-bold text-slate-900">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {project.description}
                  </p>
                  <div className="mt-4 rounded-xl border border-emerald-100 bg-emerald-50/70 px-3.5 py-2.5 text-xs font-semibold text-emerald-900">
                    Результат: {project.result}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Video reports */}
      <section className="bg-slate-100/70 border-t border-slate-200 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-accent">
                Медіазвіти
              </span>
              <h2 className="mt-1.5 font-heading text-2xl font-extrabold text-slate-900 sm:text-3xl">
                Відеозвіти
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Короткі відеорепортажі з гуманітарних виїздів та доставки допомоги.
              </p>
            </div>
            <Link
              to="/reports"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:text-primary-light"
            >
              Переглянути фінансові звіти
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {VIDEO_REPORTS.map((video) => (
              <button
                key={video.id}
                type="button"
                onClick={() => setActiveVideo(video)}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <div className="relative overflow-hidden">
                  <SafeImage
                    src={video.thumbnail}
                    alt={video.title}
                    fallbackTitle={video.title}
                    fallbackSubtitle={video.duration}
                    className="aspect-video w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/30 transition-colors group-hover:bg-slate-950/45">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg transition-transform group-hover:scale-110">
                      <Play className="h-6 w-6 fill-white ml-0.5" />
                    </div>
                  </div>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-md bg-slate-950/80 px-2 py-0.5 text-xs font-semibold text-white">
                    <Clock className="h-3 w-3" />
                    {video.duration}
                  </span>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-slate-500">{video.date}</p>
                  <h3 className="mt-1.5 font-heading text-base font-bold text-slate-900 group-hover:text-primary transition-colors">
                    {video.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 line-clamp-2">
                    {video.summary}
                  </p>
                </div>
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
            ? `Відеозвіт (демо-плейсхолдер) • ${activeVideo.duration} • ${activeVideo.date}`
            : ''
        }
        maxWidth="max-w-2xl"
        footer={
          <button
            type="button"
            onClick={() => setActiveVideo(null)}
            className="rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark cursor-pointer"
          >
            Закрити
          </button>
        }
      >
        {activeVideo && (
          <div className="space-y-4">
            <div className="relative overflow-hidden rounded-xl bg-slate-900">
              <SafeImage
                src={activeVideo.thumbnail}
                alt={activeVideo.title}
                fallbackTitle={activeVideo.title}
                className="aspect-video w-full object-cover opacity-55"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent shadow-xl">
                  <Play className="h-7 w-7 fill-white ml-1" />
                </div>
                <p className="mt-4 text-sm font-semibold">
                  Демо-прев’ю відеозвіту ({activeVideo.duration})
                </p>
                <p className="mt-1 max-w-md text-xs text-slate-200">
                  У фінальній версії сайту тут буде вбудований YouTube-плеєр із репортажем команди.
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-slate-700">
              {activeVideo.summary}
            </p>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                Таймкоди відеозвіту
              </p>
              <ul className="space-y-1.5 text-sm text-slate-700">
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

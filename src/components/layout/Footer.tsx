import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ORG_INFO } from '../../data/constants';
import { useApp } from '../../context/AppContext';

export default function Footer() {
  const { openPrivacy, openTelegram } = useApp();

  return (
    <footer className="bg-primary-dark text-slate-200 border-t border-primary-dark">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Mission */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <svg
                width="28"
                height="28"
                viewBox="0 0 32 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <rect width="32" height="32" rx="6" fill="rgba(255,255,255,0.12)" />
                <path
                  d="M8 22V14C8 9.58172 11.5817 6 16 6C20.4183 6 24 9.58172 24 14V22"
                  stroke="#FFFFFF"
                  strokeWidth="2.5"
                />
                <rect x="7" y="21.5" width="18" height="2.5" fill="#DC6512" />
                <circle cx="16" cy="14" r="2.2" fill="#FFFFFF" />
              </svg>
              <span className="font-heading text-lg font-extrabold text-white tracking-tight">
                {ORG_INFO.shortName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {ORG_INFO.mission}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs font-medium text-slate-300">
              <a
                href={ORG_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                Facebook <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
              <a
                href={ORG_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                Instagram <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
              <a
                href={ORG_INFO.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-white transition-colors"
              >
                YouTube <ArrowUpRight className="h-3 w-3 opacity-70" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Розділи
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Головна
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-slate-300 hover:text-white transition-colors">
                  Досягнення
                </Link>
              </li>
              <li>
                <Link to="/reports" className="text-slate-300 hover:text-white transition-colors">
                  Фінзвітність
                </Link>
              </li>
              <li>
                <Link to="/documents" className="text-slate-300 hover:text-white transition-colors">
                  Документи
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-slate-300 hover:text-white transition-colors">
                  Отримати допомогу
                </Link>
              </li>
              <li>
                <Link to="/admin" className="text-slate-400 hover:text-white transition-colors">
                  Демо адмінки
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Контакти
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
              <li>
                <a href={ORG_INFO.phoneHref} className="hover:text-white font-semibold tabular-nums">
                  {ORG_INFO.phone}
                </a>
                <span className="block text-xs text-slate-400 mt-0.5">
                  Гаряча лінія по Україні
                </span>
              </li>
              <li>
                <a href={ORG_INFO.emailHref} className="hover:text-white break-all">
                  {ORG_INFO.email}
                </a>
              </li>
              <li className="text-slate-400 leading-relaxed">{ORG_INFO.address}</li>
              <li>
                <button
                  type="button"
                  onClick={openTelegram}
                  className="inline-flex items-center gap-1 text-white underline decoration-white/30 underline-offset-4 hover:decoration-white font-medium cursor-pointer"
                >
                  Telegram-бот {ORG_INFO.telegramHandle}
                </button>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Зворотний зв’язок
            </h3>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Питання щодо співпраці, волонтерства або відгуки про роботу фонду.
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                to="/contacts"
                className="inline-flex items-center justify-center rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
              >
                Зв’язатися з нами
              </Link>
              <Link
                to="/feedback"
                className="inline-flex items-center justify-center rounded-lg border border-white/20 px-4 py-2.5 text-sm font-medium text-white hover:bg-white/10 transition-colors"
              >
                Скарги та пропозиції
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © 2026 {ORG_INFO.fullName}. ЄДРПОУ {ORG_INFO.edrpou}. Презентаційний демо-прототип.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/feedback" className="hover:text-white transition-colors">
              Скарги та пропозиції
            </Link>
            <button
              type="button"
              onClick={openPrivacy}
              className="hover:text-white transition-colors cursor-pointer"
            >
              Політика обробки персональних даних
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

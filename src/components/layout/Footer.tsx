import { Link } from 'react-router-dom';
import {
  HeartHandshake,
  Phone,
  Mail,
  MapPin,
  Send,
  MessageSquareWarning,
  ShieldCheck,
  Globe,
  Share2,
  PlayCircle,
} from 'lucide-react';
import { ORG_INFO } from '../../data/constants';
import { useApp } from '../../context/AppContext';

export default function Footer() {
  const { openPrivacy, openTelegram } = useApp();

  return (
    <footer className="bg-primary-dark text-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Mission */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-white">
                <HeartHandshake className="h-5.5 w-5.5" />
              </div>
              <span className="font-heading text-xl font-extrabold text-white">
                {ORG_INFO.shortName}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              {ORG_INFO.mission}
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              <button
                type="button"
                onClick={openTelegram}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-accent hover:text-white transition-colors cursor-pointer"
                aria-label="Telegram-бот"
                title="Telegram-бот"
              >
                <Send className="h-4 w-4" />
              </button>
              <a
                href={ORG_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 transition-colors"
                aria-label="Facebook"
              >
                <Globe className="h-4 w-4" />
              </a>
              <a
                href={ORG_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 transition-colors"
                aria-label="Instagram"
              >
                <Share2 className="h-4 w-4" />
              </a>
              <a
                href={ORG_INFO.socials.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-slate-200 hover:bg-white/20 transition-colors"
                aria-label="YouTube"
              >
                <PlayCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Розділи сайту
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-slate-300 hover:text-white transition-colors">
                  Головна
                </Link>
              </li>
              <li>
                <Link to="/achievements" className="text-slate-300 hover:text-white transition-colors">
                  Досягнення та проєкти
                </Link>
              </li>
              <li>
                <Link to="/reports" className="text-slate-300 hover:text-white transition-colors">
                  Фінансова звітність
                </Link>
              </li>
              <li>
                <Link to="/documents" className="text-slate-300 hover:text-white transition-colors">
                  Офіційні документи
                </Link>
              </li>
              <li>
                <Link to="/help" className="text-slate-300 hover:text-white transition-colors">
                  Звернутися за допомогою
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
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Контакти
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                <div>
                  <a href={ORG_INFO.phoneHref} className="hover:text-white font-medium block">
                    {ORG_INFO.phone}
                  </a>
                  <span className="text-xs text-slate-400">Безкоштовно по Україні</span>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                <a href={ORG_INFO.emailHref} className="hover:text-white">
                  {ORG_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 mt-0.5 text-accent" />
                <span>{ORG_INFO.address}</span>
              </li>
              <li>
                <button
                  type="button"
                  onClick={openTelegram}
                  className="inline-flex items-center gap-2 text-sky-300 hover:text-sky-200 font-medium cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Telegram-бот {ORG_INFO.telegramHandle}
                </button>
              </li>
            </ul>
          </div>

          {/* Actions & Feedback */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Зворотний зв’язок
            </h3>
            <p className="mt-4 text-sm text-slate-300 leading-relaxed">
              Маєте питання щодо співпраці, партнерства або хочете залишити відгук про роботу фонду?
            </p>
            <div className="mt-4 flex flex-col gap-2.5">
              <Link
                to="/contacts"
                className="inline-flex items-center justify-center rounded-xl bg-accent px-4 py-2.5 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
              >
                Зв’язатися з нами
              </Link>
              <Link
                to="/feedback"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <MessageSquareWarning className="h-4 w-4 text-amber-300" />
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
          <div className="flex flex-wrap items-center gap-5">
            <Link to="/feedback" className="hover:text-white transition-colors">
              Скарги та пропозиції
            </Link>
            <button
              type="button"
              onClick={openPrivacy}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              Політика обробки персональних даних
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { HeartHandshake, Menu, X, ShieldCheck, ArrowRight } from 'lucide-react';
import { ORG_INFO } from '../../data/constants';
import { useApp } from '../../context/AppContext';

interface NavLinkItem {
  to: string;
  label: string;
  end?: boolean;
}

const NAV_LINKS: NavLinkItem[] = [
  { to: '/', label: 'Головна', end: true },
  { to: '/achievements', label: 'Досягнення' },
  { to: '/reports', label: 'Фінзвітність' },
  { to: '/documents', label: 'Документи' },
  { to: '/contacts', label: 'Контакти' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { newRequestsCount } = useApp();

  const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-primary font-semibold'
        : 'text-slate-600 hover:text-primary'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-white shadow-sm group-hover:bg-primary-light transition-colors">
            <HeartHandshake className="h-5.5 w-5.5" />
          </div>
          <div className="leading-tight">
            <span className="block font-heading text-lg font-extrabold tracking-tight text-primary">
              {ORG_INFO.shortName}
            </span>
            <span className="hidden sm:block text-[11px] font-medium text-slate-500">
              Благодійний фонд
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Основна навігація">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.end} className={navLinkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-medium text-slate-500 hover:border-slate-300 hover:text-slate-800 hover:bg-slate-100 transition-colors"
            title="Перейти в демонстраційну панель адміністратора"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>Демо адмінки</span>
            {newRequestsCount > 0 && (
              <span className="ml-0.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-white">
                {newRequestsCount}
              </span>
            )}
          </Link>
          <Link
            to="/help"
            className="inline-flex items-center gap-2 rounded-xl bg-accent px-4.5 py-2.5 text-sm font-bold text-white shadow-sm shadow-accent/25 hover:bg-accent-hover transition-colors whitespace-nowrap"
          >
            Звернутися за допомогою
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/help"
            className="hidden sm:inline-flex items-center rounded-xl bg-accent px-3.5 py-2 text-xs font-bold text-white hover:bg-accent-hover transition-colors"
          >
            Допомога
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors"
            aria-label={mobileOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pb-5 pt-3 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Мобільна навігація">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-primary-soft text-primary font-semibold'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-slate-100 pt-4">
            <Link
              to="/help"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent px-4 py-3 text-sm font-bold text-white hover:bg-accent-hover transition-colors"
            >
              Звернутися за допомогою
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
            >
              <ShieldCheck className="h-4 w-4" />
              Демо адмінки
              {newRequestsCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[11px] font-bold text-white">
                  {newRequestsCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

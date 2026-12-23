import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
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

function BrandMark() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect width="32" height="32" rx="6" fill="#0D2C4A" />
      <path d="M8 22V14C8 9.58172 11.5817 6 16 6C20.4183 6 24 9.58172 24 14V22" stroke="#FFFFFF" strokeWidth="2.5" />
      <rect x="7" y="21.5" width="18" height="2.5" fill="#DC6512" />
      <circle cx="16" cy="14" r="2.2" fill="#FFFFFF" />
    </svg>
  );
}

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { newRequestsCount } = useApp();

  const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
    `relative py-1 text-sm transition-colors whitespace-nowrap ${
      isActive
        ? 'text-primary font-semibold after:absolute after:inset-x-0 after:-bottom-[22px] after:h-[2px] after:bg-primary'
        : 'text-ink-muted hover:text-ink font-medium'
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark />
          <div className="leading-none">
            <span className="block font-heading text-[17px] font-extrabold tracking-tight text-primary">
              {ORG_INFO.shortName}
            </span>
            <span className="hidden sm:block mt-0.5 text-[11px] font-medium text-ink-subtle">
              Благодійний фонд
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Основна навігація">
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
            className="inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1.5 text-xs font-medium text-ink-muted hover:border-line-strong hover:text-ink transition-colors"
            title="Перейти в демонстраційну панель адміністратора"
          >
            <span>Демо адмінки</span>
            {newRequestsCount > 0 && (
              <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-primary px-1 text-[10px] font-semibold text-white tabular-nums">
                {newRequestsCount}
              </span>
            )}
          </Link>
          <Link
            to="/help"
            className="inline-flex items-center rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover transition-colors whitespace-nowrap"
          >
            Звернутися за допомогою
          </Link>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <Link
            to="/help"
            className="hidden sm:inline-flex items-center rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-hover transition-colors"
          >
            Допомога
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line text-ink hover:bg-surface-muted transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Закрити меню' : 'Відкрити меню'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-line bg-surface px-4 pb-5 pt-3">
          <nav className="flex flex-col divide-y divide-line/60" aria-label="Мобільна навігація">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `py-3 text-sm transition-colors ${
                    isActive
                      ? 'text-primary font-semibold'
                      : 'text-ink-muted hover:text-ink font-medium'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-line pt-4">
            <Link
              to="/help"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              Звернутися за допомогою
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2 text-xs font-medium text-ink-muted hover:bg-surface-muted transition-colors"
            >
              Демо адмінки
              {newRequestsCount > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-primary px-1 text-[10px] font-semibold text-white tabular-nums">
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

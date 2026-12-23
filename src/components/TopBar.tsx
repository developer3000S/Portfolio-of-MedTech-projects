import { useState } from 'react';
import { Lock, LogOut, Maximize2, Menu, Minimize2, X } from 'lucide-react';
import { PresentationView } from '../types';

interface TopBarProps {
  activeView: PresentationView;
  onSelectView: (view: PresentationView) => void;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  isAdmin: boolean;
  adminEmail: string | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { id: PresentationView; label: string }[] = [
  { id: 'slides', label: 'Слайды' },
  { id: 'overview', label: 'Обзор' },
  { id: 'comparison', label: 'Сравнение' },
  { id: 'roadmap', label: 'Дорожная карта' },
];

export function TopBar({
  activeView,
  onSelectView,
  isFullscreen,
  onToggleFullscreen,
  isAdmin,
  adminEmail,
  onOpenLogin,
  onLogout,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  function handleNav(view: PresentationView) {
    onSelectView(view);
    setMenuOpen(false);
  }

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE2EA] bg-white">
      <div className="flex h-14 items-center justify-between gap-4 px-4 md:gap-8 md:px-8">
        <button
          type="button"
          onClick={() => handleNav('slides')}
          className="shrink-0 whitespace-nowrap font-display text-lg font-semibold tracking-tight text-[#0F172A] transition-colors hover:text-[#1D4ED8]"
        >
          Портфель проектов
        </button>

        <nav
          aria-label="Основная навигация"
          className="hidden items-center gap-7 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative shrink-0 whitespace-nowrap py-1 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#0F172A]'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#1D4ED8]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 md:flex">
          {isAdmin ? (
            <>
              <span
                title={adminEmail ?? 'Администратор'}
                className="max-w-[180px] truncate font-mono text-[11px] font-medium text-[#0F766E]"
              >
                {adminEmail ?? 'Админ'}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#C4CDD9] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Выйти
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={onOpenLogin}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md border border-[#C4CDD9] bg-white px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
            >
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              Вход
            </button>
          )}

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                Выйти
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                На весь экран
              </>
            )}
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? 'Закрыть меню навигации' : 'Открыть меню навигации'}
          aria-expanded={menuOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#DCE2EA] text-[#0F172A] md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <nav
          aria-label="Мобильная навигация"
          className="flex flex-col border-t border-[#DCE2EA] bg-white px-4 py-2 md:hidden"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[44px] items-center justify-between border-b border-[#F0F3F7] text-left text-sm font-medium ${
                  isActive ? 'text-[#1D4ED8]' : 'text-[#0F172A]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && <span className="text-xs">Активно</span>}
              </button>
            );
          })}
          {isAdmin ? (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onLogout();
              }}
              className="flex min-h-[44px] items-center justify-between text-left text-sm font-medium text-[#0F766E]"
            >
              <span>Выйти ({adminEmail ?? 'Админ'})</span>
              <LogOut className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenLogin();
              }}
              className="flex min-h-[44px] items-center justify-between text-left text-sm font-medium text-[#0F172A]"
            >
              <span>Вход администратора</span>
              <Lock className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </nav>
      )}
    </header>
  );
}

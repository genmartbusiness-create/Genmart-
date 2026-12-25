import { ReactNode } from 'react';
import {
  Home,
  LayoutGrid,
  ClipboardList,
  Newspaper,
  User,
  CheckCircle2,
  Clock,
  XCircle,
} from 'lucide-react';
import { AppRoute, BusinessAccount } from '../types/genmart';

interface NavigationShellProps {
  currentRoute: AppRoute;
  onNavigate: (route: AppRoute) => void;
  activeAccount: BusinessAccount | null;
  children: ReactNode;
}

const DESKTOP_NAV: { route: AppRoute; label: string }[] = [
  { route: 'home', label: 'Home' },
  { route: 'products', label: 'Products' },
  { route: 'requirements', label: 'Requirements' },
  { route: 'offers', label: 'Offers' },
  { route: 'feed', label: 'Feed' },
];

const MOBILE_NAV: { route: AppRoute; label: string; icon: typeof Home }[] = [
  { route: 'home', label: 'Home', icon: Home },
  { route: 'products', label: 'Products', icon: LayoutGrid },
  { route: 'requirements', label: 'Requirements', icon: ClipboardList },
  { route: 'feed', label: 'Feed', icon: Newspaper },
  { route: 'profile', label: 'Profile', icon: User },
];

export function NavigationShell({
  currentRoute,
  onNavigate,
  activeAccount,
  children,
}: NavigationShellProps) {
  const isActive = (route: AppRoute) => {
    if (route === 'products' && currentRoute === 'product-detail') return true;
    return currentRoute === route;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F7FC] text-[#252238]">
      {/* Desktop Top Bar (3-zone contract: Wordmark | 5 single-line nav links | 1 primary action) */}
      <header className="sticky top-0 z-40 h-12 md:h-16 bg-white/95 backdrop-blur-md border-b border-[#E6E3F1]">
        <div className="max-w-7xl mx-auto h-full px-4 md:px-6 lg:px-8 flex items-center justify-between gap-4 md:gap-8">
          {/* Zone 1: Single wordmark */}
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-lg md:text-xl font-extrabold tracking-tight text-[#4B2E83] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83] rounded-md"
          >
            GENMART
          </button>

          {/* Zone 2: Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium"
          >
            {DESKTOP_NAV.map((item) => {
              const active = isActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => onNavigate(item.route)}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83] rounded-sm ${
                    active
                      ? 'text-[#4B2E83] font-semibold'
                      : 'text-[#77748A] hover:text-[#252238]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[2px] h-[2px] bg-[#4B2E83] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            {activeAccount ? (
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="inline-flex items-center gap-2 px-3.5 py-2 md:px-4 rounded-xl bg-[#EEECF8] hover:bg-[#E2DEF3] text-[#4B2E83] text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4B2E83]"
              >
                {activeAccount.verificationStatus === 'verified' ? (
                  <CheckCircle2 className="w-4 h-4 text-[#45A982]" />
                ) : activeAccount.verificationStatus === 'rejected' ? (
                  <XCircle className="w-4 h-4 text-[#C84D46]" />
                ) : (
                  <Clock className="w-4 h-4 text-[#C27B12]" />
                )}
                <span className="max-w-[110px] md:max-w-[140px] truncate">
                  {activeAccount.ownerName.split(' ')[0]}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('register')}
                className="px-3.5 py-2 md:px-5 md:py-2.5 rounded-xl bg-[#4B2E83] hover:bg-[#3B236A] text-white text-xs md:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors shadow-[0_2px_10px_-2px_rgba(75,46,131,0.28)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#4B2E83]"
              >
                Join GENMART
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-16 md:pb-0">{children}</main>

      {/* Mobile Fixed Bottom Navigation Bar (5 items, h-14 = 56px; top bar 48px + bottom 56px = 104px < 15% of mobile viewport) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-14 pb-safe bg-white/95 backdrop-blur-md border-t border-[#E6E3F1]"
      >
        <div className="grid grid-cols-5 h-full items-center">
          {MOBILE_NAV.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.route);
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`flex flex-col items-center justify-center min-h-[44px] h-full transition-colors cursor-pointer focus-visible:outline-none focus-visible:bg-[#EEECF8] ${
                  active ? 'text-[#4B2E83]' : 'text-[#77748A]'
                }`}
                aria-current={active ? 'page' : undefined}
              >
                <Icon className="w-[19px] h-[19px]" strokeWidth={active ? 2.3 : 1.8} />
                <span className={`text-[10px] mt-0.5 leading-none tracking-tight ${active ? 'font-semibold' : 'font-medium'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

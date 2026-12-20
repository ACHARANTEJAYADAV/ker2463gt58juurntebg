import {useState} from 'react';
import {Menu, X, LogOut} from 'lucide-react';
import {XtensorLogo} from './XtensorLogo';
import type {PageRoute} from '../pages/HomePage';

export interface AuthUser {
  name: string;
  email: string;
  downloadAccess?: boolean;
}

interface TopBarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  user: AuthUser | null;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onLogout: () => void;
}

const NAV_LINKS: {label: string; page: PageRoute}[] = [
  {label: 'Compute', page: 'compute'},
  {label: 'Download', page: 'download'},
  {label: 'About', page: 'about'},
  {label: 'Careers', page: 'careers'},
  {label: 'Contact', page: 'contact'},
];

export function TopBar({activePage, onNavigate, user, onOpenAuth, onLogout}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (page: PageRoute) => {
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 h-12 bg-[#f8f9fb]/95 backdrop-blur-md border-b border-[#d9dde6]">
      <div className="h-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-8">
        {/* Left zone: Mobile menu toggle + Xtensor logo */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 -ml-1.5 text-[#0a0e1a] hover:bg-[#eef0f4] rounded-md transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf]"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className="inline-flex items-center whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] focus-visible:outline-offset-4 rounded"
            aria-label="Xtensor home"
          >
            <XtensorLogo compact />
          </button>
        </div>

        {/* Center zone: Primary page navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          {NAV_LINKS.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                type="button"
                onClick={() => handleLinkClick(link.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative text-[13px] font-medium transition-colors whitespace-nowrap shrink-0 py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] focus-visible:outline-offset-4 after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:bg-[#163bbf] after:transition-all after:duration-200 ${
                  isActive
                    ? 'text-[#0a0e1a] after:w-full'
                    : 'text-[#525969] hover:text-[#0a0e1a] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        {/* Right zone: Log in / Sign up controls */}
        <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
          {user ? (
            <>
              <span className="hidden sm:inline text-[13px] font-medium text-[#0a0e1a] whitespace-nowrap max-w-[140px] truncate">
                {user.name}
              </span>
              <button
                type="button"
                onClick={onLogout}
                className="inline-flex items-center gap-1.5 h-8 px-2.5 sm:px-3 text-[12px] font-medium text-[#0a0e1a] hover:bg-[#eef0f4] border border-[#d9dde6] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf]"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Log out</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="h-8 px-2 sm:px-2.5 text-[12px] sm:text-[13px] font-medium text-[#525969] hover:text-[#0a0e1a] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf]"
              >
                Log in
              </button>
              <button
                type="button"
                onClick={() => onOpenAuth('signup')}
                className="h-8 px-3 sm:px-3.5 text-[12px] font-semibold text-white bg-[#0a0e1a] hover:bg-[#163bbf] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#163bbf] focus-visible:outline-offset-2"
              >
                Sign up
              </button>
            </>
          )}
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden bg-[#f8f9fb] border-b border-[#d9dde6] px-3 py-2 flex flex-col gap-0.5 shadow-sm"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('home')}
            className={`text-left min-h-[44px] px-3 text-[15px] font-medium rounded-md transition-colors ${
              activePage === 'home' ? 'bg-[#eef0f4] text-[#0a0e1a]' : 'text-[#525969] hover:bg-[#eef0f4]'
            }`}
          >
            Home
          </button>
          {NAV_LINKS.map((link) => (
            <button
              key={link.page}
              type="button"
              onClick={() => handleLinkClick(link.page)}
              className={`text-left min-h-[44px] px-3 text-[15px] font-medium rounded-md transition-colors ${
                activePage === link.page
                  ? 'bg-[#eef0f4] text-[#0a0e1a]'
                  : 'text-[#525969] hover:bg-[#eef0f4]'
              }`}
            >
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}

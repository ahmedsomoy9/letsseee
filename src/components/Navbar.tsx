import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, QrCode, X } from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Welcome' },
  { to: '/photos', label: 'Photos' },
  { to: '/surprise', label: 'Surprise' },
  { to: '/letter', label: 'Final Letter' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8D7DD]/80 bg-[#FBF7F2]/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6">
        {/* Zone 1: Single-line brand wordmark */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="font-editorial italic text-2xl font-semibold tracking-tight text-[#382128] whitespace-nowrap shrink-0 hover:text-[#B35672] transition-colors"
        >
          For Nivrity
        </Link>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Story chapters"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6C4E57]"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#B35672] text-[#382128]'
                    : 'border-transparent hover:text-[#382128] hover:border-[#DFC2CC]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/qr"
            onClick={() => setMobileOpen(false)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#382128] px-3.5 py-2 text-xs font-medium text-[#FFFDF9] hover:bg-[#52323C] transition-colors whitespace-nowrap shrink-0"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>QR Keepsake</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-lg text-[#382128] hover:bg-[#F3E5EA] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile chapters"
          className="md:hidden border-t border-[#E8D7DD] bg-[#FFFDF9] px-4 py-3 space-y-1"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `flex items-center min-h-[44px] rounded-xl px-3 text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F8EAEF] text-[#8F3D57]'
                    : 'text-[#6C4E57] hover:bg-[#FBF7F2] hover:text-[#382128]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/qr"
            onClick={() => setMobileOpen(false)}
            className="flex items-center gap-2 min-h-[44px] rounded-xl px-3 text-sm font-medium text-[#382128] hover:bg-[#FBF7F2]"
          >
            <QrCode className="w-4 h-4 text-[#B35672]" />
            <span>QR Keepsake</span>
          </Link>
        </nav>
      )}
    </header>
  );
}

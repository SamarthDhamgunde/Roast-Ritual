import { useEffect, useState } from 'react';
import { Menu as MenuIcon, Moon, ShoppingBag, Sun, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { useTheme } from '../context/ThemeContext.jsx';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/about', label: 'Our Story' },
  { to: '/locations', label: 'Locations' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    if (mobileOpen) window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-200 border-b-2 py-1 ${
      isActive
        ? 'border-amber-700 text-[#2C1E16] dark:border-amber-500 dark:text-stone-100'
        : 'border-transparent text-stone-600 hover:text-[#2C1E16] dark:text-stone-400 dark:hover:text-stone-100'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#FAF8F5]/95 backdrop-blur-md dark:border-stone-800 dark:bg-stone-950/95">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:gap-6 sm:px-6 lg:gap-8 lg:px-8">
        <Link
          to="/"
          className="font-serif text-lg font-semibold tracking-tight whitespace-nowrap shrink-0 text-[#2C1E16] sm:text-xl dark:text-stone-100"
        >
          Roast &amp; Ritual
        </Link>

        <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={navLinkClass}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition-colors hover:bg-stone-100 dark:border-stone-800 dark:text-stone-200 dark:hover:bg-stone-900 cursor-pointer"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link
            to="/checkout"
            aria-label={`Open cart with ${itemCount} items`}
            className="relative inline-flex h-10 items-center gap-1.5 rounded-lg bg-amber-700 px-3 text-sm font-medium whitespace-nowrap shrink-0 text-white transition-colors hover:bg-amber-800 sm:gap-2 sm:px-3.5 dark:bg-amber-600 dark:hover:bg-amber-500"
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="hidden sm:inline">Bag</span>
            <span
              key={itemCount}
              className="motion-safe:animate-bag-bump inline-flex min-w-[1.25rem] items-center justify-center rounded-full bg-white/20 px-1.5 py-0.5 text-xs font-semibold tabular-nums"
            >
              {itemCount}
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 text-stone-700 transition-colors hover:bg-stone-100 md:hidden dark:border-stone-800 dark:text-stone-200 dark:hover:bg-stone-900 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <div className="motion-safe:animate-fade-in max-h-[calc(100svh-4rem)] overflow-y-auto border-t border-stone-200 bg-[#FAF8F5] px-4 py-3 md:hidden dark:border-stone-800 dark:bg-stone-950">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-amber-700/10 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300'
                      : 'text-stone-700 hover:bg-stone-100 dark:text-stone-300 dark:hover:bg-stone-900'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}

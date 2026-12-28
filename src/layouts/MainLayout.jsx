import { CheckCircle2, X } from 'lucide-react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import Footer from '../components/Footer.jsx';
import Navbar from '../components/Navbar.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function MainLayout() {
  const { toastMessage, dismissToast } = useCart();
  const { pathname } = useLocation();

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#2C1E16] transition-colors duration-200 dark:bg-stone-950 dark:text-stone-100">
      <Navbar />

      <main key={pathname} className="motion-safe:animate-fade-in flex-1">
        <Outlet />
      </main>

      <Footer />

      {toastMessage ? (
        <div
          role="status"
          aria-live="polite"
          className="motion-safe:animate-toast-in fixed bottom-4 left-4 right-4 z-50 flex items-center justify-between gap-2.5 rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-sm text-[#2C1E16] shadow-lg sm:bottom-5 sm:left-auto sm:right-5 sm:max-w-md sm:justify-start sm:gap-3 sm:px-4 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-100"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-amber-700 dark:text-amber-500" />
            <span className="truncate">{toastMessage}</span>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <Link
              to="/checkout"
              className="font-medium text-amber-700 underline underline-offset-2 hover:text-amber-800 whitespace-nowrap dark:text-amber-400 dark:hover:text-amber-300"
            >
              View bag
            </Link>
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="p-0.5 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}

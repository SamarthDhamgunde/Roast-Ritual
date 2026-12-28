import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-200 bg-stone-100/70 dark:border-stone-800 dark:bg-stone-900/60">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 sm:gap-10 lg:grid-cols-4">
          <div className="sm:col-span-2 lg:col-span-2">
            <Link
              to="/"
              className="font-serif text-2xl font-semibold tracking-tight text-[#2C1E16] dark:text-stone-100"
            >
              Roast &amp; Ritual
            </Link>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Artisanal coffee roasters and neighborhood cafes dedicated to Indian
              single-origin estates, slow-roasted espresso, and morning bakehouse
              traditions.
            </p>
            <p className="mt-4 text-xs text-stone-500 dark:text-stone-400">
              hello@roastandritual.in · +91 20 4851 2290
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#2C1E16] dark:text-stone-100">
              Explore
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
              <li>
                <Link to="/menu" className="transition-colors hover:text-[#2C1E16] dark:hover:text-stone-100">
                  Full Menu
                </Link>
              </li>
              <li>
                <Link to="/about" className="transition-colors hover:text-[#2C1E16] dark:hover:text-stone-100">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/locations" className="transition-colors hover:text-[#2C1E16] dark:hover:text-stone-100">
                  Locations
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#2C1E16] dark:hover:text-stone-100">
                  Contact &amp; Catering
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-[#2C1E16] dark:text-stone-100">
              Roastery Cafes
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-stone-600 dark:text-stone-400">
              <li>Pune · Koregaon Park</li>
              <li>Mumbai · Bandra West</li>
              <li>Bengaluru · Indiranagar</li>
              <li className="pt-1 text-xs text-stone-500 dark:text-stone-400">
                Open daily from 7:30 AM
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-stone-200 pt-6 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between dark:border-stone-800 dark:text-stone-400">
          <p>© {year} Roast &amp; Ritual. All rights reserved.</p>
          <p>Prices listed in Indian Rupees (₹), exclusive of 5% GST at checkout.</p>
        </div>
      </div>
    </footer>
  );
}

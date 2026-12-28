import { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';
import Button from '../components/Button.jsx';
import ProductCard from '../components/ProductCard.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { ProductCardSkeleton } from '../components/Skeleton.jsx';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData.js';

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    timerRef.current = setTimeout(() => setIsLoading(false), 420);
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;
    setActiveCategory(category);
    setIsLoading(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setIsLoading(false), 240);
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.shortDescription.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.notes && item.notes.toLowerCase().includes(q));
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const resetFilters = () => {
    setActiveCategory('All');
    setSearchQuery('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <SectionHeader
        badge="Cafe Menu"
        title="Crafted drinks & daily bakes"
        subtitle="Filter by category or search tasting notes. Tap Customize on any item to select size, milk choice, or extra espresso shots."
      />

      {/* Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col gap-4 border-b border-stone-200 pb-6 sm:mt-10 md:flex-row md:items-center md:justify-between dark:border-stone-800">
        <div
          role="tablist"
          aria-label="Filter menu by category"
          className="grid grid-cols-2 gap-1.5 rounded-lg bg-stone-100 p-1 sm:inline-flex sm:w-auto sm:flex-wrap sm:items-center dark:bg-stone-900"
        >
          {MENU_CATEGORIES.map((category) => {
            const isSelected = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => handleCategoryChange(category)}
                className={`min-h-[40px] whitespace-nowrap shrink-0 rounded-md px-3.5 py-2 text-center text-xs font-medium transition-all duration-150 cursor-pointer sm:text-sm ${
                  isSelected
                    ? 'bg-white text-[#2C1E16] shadow-xs dark:bg-stone-800 dark:text-stone-100'
                    : 'text-stone-600 hover:text-[#2C1E16] dark:text-stone-400 dark:hover:text-stone-100'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72 lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search coffee, cocoa, pastry..."
            aria-label="Search menu items"
            className="min-h-[44px] w-full rounded-lg border border-stone-200 bg-white py-2.5 pl-10 pr-9 text-sm text-[#2C1E16] placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-500 dark:focus:ring-amber-500/20"
          />
          {searchQuery ? (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Results Count */}
      <div className="mt-5 flex items-center justify-between text-xs text-stone-500 sm:mt-6 dark:text-stone-400">
        <p className="tabular-nums">
          {isLoading
            ? 'Loading menu...'
            : `Showing ${filteredItems.length} of ${MENU_ITEMS.length} items`}
        </p>
        {!isLoading && (activeCategory !== 'All' || searchQuery) ? (
          <button
            type="button"
            onClick={resetFilters}
            className="font-medium text-amber-700 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-300 cursor-pointer"
          >
            Reset filters
          </button>
        ) : null}
      </div>

      {/* Product Grid or Skeletons */}
      {isLoading ? (
        <div
          aria-busy="true"
          aria-label="Loading menu items"
          className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8"
        >
          {Array.from({ length: activeCategory === 'All' ? 6 : 5 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : filteredItems.length > 0 ? (
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {filteredItems.map((item, idx) => (
            <div
              key={item.id}
              style={{ animationDelay: `${Math.min(idx * 45, 320)}ms` }}
              className="motion-safe:animate-fade-up h-full"
            >
              <ProductCard item={item} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-xl border border-stone-200 bg-white px-6 py-16 text-center dark:border-stone-800 dark:bg-stone-900">
          <p className="font-serif text-xl text-[#2C1E16] dark:text-stone-100">
            No menu items matched your search
          </p>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Try searching for espresso, chocolate, lemonade, or croissant.
          </p>
          <div className="mt-6">
            <Button variant="primary" size="md" onClick={resetFilters}>
              Show All 15 Items
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

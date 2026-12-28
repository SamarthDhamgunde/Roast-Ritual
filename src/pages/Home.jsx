import { ArrowRight, MapPin } from 'lucide-react';
import Button from '../components/Button.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { IMAGES, MENU_ITEMS, TESTIMONIALS } from '../data/menuData.js';

export default function Home() {
  const favorites = MENU_ITEMS.filter((item) => item.featured).slice(0, 3);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-stone-950">
        <img
          src={IMAGES.hero}
          alt="Roast & Ritual morning espresso bar and pour-over counter"
          referrerPolicy="no-referrer"
          className="h-[72svh] min-h-[460px] max-h-[680px] w-full object-cover object-center sm:h-[580px] lg:h-[640px]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-stone-950/92 via-stone-950/65 to-stone-950/30 sm:bg-gradient-to-r sm:from-stone-950/90 sm:via-stone-950/65 sm:to-stone-950/30"
        />
        <div className="absolute inset-0 flex items-end pb-10 sm:items-center sm:pb-0">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="motion-safe:animate-fade-up text-xs font-medium tracking-wide text-amber-300 sm:text-sm">
                Small-Batch Indian Specialty Coffee
              </p>
              <h1 className="motion-safe:animate-fade-up [animation-delay:80ms] mt-2.5 font-serif text-3xl font-medium leading-[1.12] tracking-tight text-white text-balance min-[420px]:text-4xl sm:mt-3 sm:text-5xl lg:text-6xl">
                Quiet mornings, roasted fresh each week.
              </h1>
              <p className="motion-safe:animate-fade-up [animation-delay:160ms] mt-3.5 max-w-lg text-sm leading-relaxed text-stone-200 sm:mt-5 sm:text-base lg:text-lg">
                Single-origin espresso from Chikmagalur, velvety hot chocolate,
                and morning-laminated pastries crafted to slow down your day.
              </p>
              <div className="motion-safe:animate-fade-up [animation-delay:240ms] mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center sm:mt-8 sm:gap-3.5">
                <Button to="/menu" variant="primary" size="lg" className="w-full min-[420px]:w-auto">
                  <span>Order Ahead</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
                <Button
                  to="/locations"
                  variant="outline"
                  size="lg"
                  className="w-full border-white/40 text-white hover:border-white hover:bg-white/10 min-[420px]:w-auto dark:border-white/40 dark:text-white dark:hover:bg-white/10"
                >
                  <MapPin className="h-4 w-4" />
                  <span>Find a Cafe</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Favorites */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <SectionHeader
          badge="Customer Favorites"
          title="Signatures poured daily"
          subtitle="Three house classics our regulars return for across Pune, Mumbai, and Bengaluru."
          action={
            <Button to="/menu" variant="outline" size="md">
              <span>Explore Full Menu</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-8">
          {favorites.map((item, idx) => (
            <Reveal
              key={item.id}
              delay={idx * 90}
              className={
                idx === 2
                  ? 'sm:col-span-2 sm:mx-auto sm:w-full sm:max-w-[calc(50%-0.75rem)] lg:col-span-1 lg:max-w-none'
                  : ''
              }
            >
              <ProductCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Our Craft Split Section */}
      <section className="border-y border-stone-200 bg-stone-100/60 dark:border-stone-800 dark:bg-stone-900/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
            <Reveal className="overflow-hidden rounded-xl bg-stone-200 dark:bg-stone-800">
              <img
                src={IMAGES.roasting}
                alt="Freshly roasted Arabica coffee beans cooling in steel tray"
                referrerPolicy="no-referrer"
                loading="lazy"
                className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03] lg:aspect-auto lg:h-full lg:min-h-[340px]"
              />
            </Reveal>

            <Reveal delay={100} className="flex flex-col justify-center">
              <SectionHeader
                badge="Our Craft"
                title="From shade-grown estates to your cup"
                subtitle="We work directly with family growers in Chikmagalur and Bababudangiri, roasting in 12 kg batches every Monday and Thursday so every espresso carries sweet cocoa depth and crisp aromatic clarity."
              />

              <div className="mt-7 grid grid-cols-3 gap-3 border-y border-stone-200 py-5 sm:mt-8 sm:gap-6 dark:border-stone-800">
                <div>
                  <p className="font-serif text-xl font-medium tabular-nums text-[#2C1E16] sm:text-2xl dark:text-stone-100">
                    12 kg
                  </p>
                  <p className="mt-1 text-xs leading-snug text-stone-600 dark:text-stone-400">
                    Roast batch size
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-medium tabular-nums text-[#2C1E16] sm:text-2xl dark:text-stone-100">
                    48 hr
                  </p>
                  <p className="mt-1 text-xs leading-snug text-stone-600 dark:text-stone-400">
                    Pastry fermentation
                  </p>
                </div>
                <div>
                  <p className="font-serif text-xl font-medium tabular-nums text-[#2C1E16] sm:text-2xl dark:text-stone-100">
                    3
                  </p>
                  <p className="mt-1 text-xs leading-snug text-stone-600 dark:text-stone-400">
                    Neighborhood cafes
                  </p>
                </div>
              </div>

              <div className="mt-7 sm:mt-8">
                <Button to="/about" variant="secondary" size="md">
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <SectionHeader
          badge="Voices"
          title="Shared across morning tables"
          subtitle="Notes from guests who make Roast & Ritual part of their daily routine."
          align="center"
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {TESTIMONIALS.map((entry, idx) => (
            <Reveal
              key={entry.id}
              delay={idx * 90}
              as="figure"
              className={`flex h-full flex-col justify-between rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900 ${
                idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
              }`}
            >
              <blockquote className="text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                “{entry.quote}”
              </blockquote>
              <figcaption className="mt-5 border-t border-stone-100 pt-4 sm:mt-6 dark:border-stone-800">
                <p className="text-sm font-semibold text-[#2C1E16] dark:text-stone-100">
                  {entry.name}
                </p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                  {entry.role} · {entry.city}
                </p>
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

import Button from '../components/Button.jsx';
import Reveal from '../components/Reveal.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { CRAFT_PILLARS, GALLERY_IMAGES, IMAGES } from '../data/menuData.js';

export default function About() {
  return (
    <div>
      {/* Story Hero */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-14">
          <div className="flex flex-col justify-center">
            <SectionHeader
              badge="Our Story"
              title="Built around the quiet ritual of a well-made cup"
              subtitle="Founded in Pune in 2019, Roast & Ritual began as a single 12 kg cast-iron drum roaster tucked behind an olive courtyard. Our goal was simple: roast Indian single-origin coffee with honesty and serve it in spaces built for unhurried conversation."
            />
            <p className="mt-5 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
              Every season we cup dozens of micro-lots from family-run estates across
              the Western Ghats. By working closely with growers on harvest ripeness
              and shade-drying protocols, we bring forward sweet milk-chocolate,
              roasted nut, and soft orchard fruit notes without bitterness.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/menu" variant="primary">
                Browse the Menu
              </Button>
              <Button to="/locations" variant="outline">
                Visit a Roastery
              </Button>
            </div>
          </div>

          <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
            <img
              src={IMAGES.roasting}
              alt="Artisan roaster tending freshly roasted beans at Roast & Ritual"
              referrerPolicy="no-referrer"
              className="h-full min-h-[320px] w-full object-cover object-center"
            />
          </div>
        </div>
      </section>

      {/* Ethical Sourcing Pillars */}
      <section className="border-y border-stone-200 bg-stone-100/60 dark:border-stone-800 dark:bg-stone-900/40">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <SectionHeader
            badge="Sourcing & Craft"
            title="Three standards behind every pour"
            subtitle="From farm gate pricing to morning bakehouse lamination, quality rests on repeatable care."
          />

          <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <Reveal
                key={pillar.number}
                delay={idx * 90}
                className={`rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900 ${
                  idx === 2 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <p className="font-serif text-lg font-medium tabular-nums text-amber-700 dark:text-amber-500">
                  {pillar.number}.
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-[#2C1E16] dark:text-stone-100">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Cafe & Roasting Photo Gallery */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <SectionHeader
          badge="Gallery"
          title="Inside our roastery & cafes"
          subtitle="A glimpse into our morning roasting trays, ceramic coffee bars, and bakehouse tables."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:gap-8">
          {GALLERY_IMAGES.map((photo, idx) => (
            <Reveal
              key={photo.caption}
              delay={idx * 75}
              as="figure"
              className="overflow-hidden rounded-xl border border-stone-200 bg-white dark:border-stone-800 dark:bg-stone-900"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
                />
              </div>
              <figcaption className="px-5 py-3.5 text-sm text-stone-600 dark:text-stone-400">
                {photo.caption}
              </figcaption>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

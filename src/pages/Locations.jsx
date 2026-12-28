import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, Phone, Users, X } from 'lucide-react';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { LocationCardSkeleton } from '../components/Skeleton.jsx';
import { LOCATIONS } from '../data/menuData.js';

const TIME_SLOTS = ['9:00 AM', '11:00 AM', '1:30 PM', '4:00 PM', '6:30 PM', '8:00 PM'];

function todayISO() {
  const now = new Date();
  return now.toISOString().split('T')[0];
}

export default function Locations() {
  const [selectedBranch, setSelectedBranch] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [formState, setFormState] = useState({
    name: '',
    phone: '',
    date: todayISO(),
    time: TIME_SLOTS[2],
    guests: '2',
  });
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 360);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setSelectedBranch(null);
      }
    };
    if (selectedBranch) {
      window.addEventListener('keydown', handleKey);
    }
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedBranch]);

  const openModal = (branch) => {
    setSelectedBranch(branch);
    setConfirmation(null);
    setFormError('');
  };

  const closeModal = () => {
    setSelectedBranch(null);
    setConfirmation(null);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!formState.phone.trim() || formState.phone.trim().length < 8) {
      setFormError('Please enter a valid phone number.');
      return;
    }
    setFormError('');
    const refCode = `TB-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      refCode,
      branchName: `${selectedBranch.city} — ${selectedBranch.neighborhood}`,
      ...formState,
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <SectionHeader
        badge="Locations"
        title="Find your neighborhood cafe"
        subtitle="Three sunlit cafes built for slow espresso mornings, remote work sessions, and weekend gatherings."
      />

      {isLoading ? (
        <div
          aria-busy="true"
          aria-label="Loading cafe locations"
          className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={
                i === 2
                  ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.75rem)] lg:col-span-1 lg:max-w-none'
                  : ''
              }
            >
              <LocationCardSkeleton />
            </div>
          ))}
        </div>
      ) : (
      <div className="mt-8 grid grid-cols-1 gap-6 sm:mt-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
        {LOCATIONS.map((branch, idx) => (
          <article
            key={branch.id}
            style={{ animationDelay: `${idx * 80}ms` }}
            className={`motion-safe:animate-fade-up flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 ${
              idx === 2
                ? 'md:col-span-2 md:mx-auto md:w-full md:max-w-[calc(50%-0.75rem)] lg:col-span-1 lg:max-w-none'
                : ''
            }`}
          >
            <div className="aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
              <img
                src={branch.image}
                alt={`Roast & Ritual ${branch.city} cafe`}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="h-full w-full object-cover object-center"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <h2 className="font-serif text-2xl font-medium text-[#2C1E16] dark:text-stone-100">
                {branch.city}
              </h2>
              <p className="mt-0.5 text-sm font-medium text-amber-800 dark:text-amber-400">
                {branch.neighborhood}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                {branch.description}
              </p>

              <div className="mt-5 space-y-2.5 text-sm text-stone-700 dark:text-stone-300">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  <span>{branch.hours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  <span className="tabular-nums">{branch.phone}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Users className="mt-0.5 h-4 w-4 shrink-0 text-stone-400" />
                  <span>{branch.seats}</span>
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {branch.amenities.map((amenity) => (
                  <Badge key={amenity} variant="neutral">
                    {amenity}
                  </Badge>
                ))}
              </div>

              <div className="mt-auto border-t border-stone-100 pt-5 dark:border-stone-800">
                <Button
                  variant="primary"
                  className="w-full"
                  onClick={() => openModal(branch)}
                >
                  <Calendar className="h-4 w-4" />
                  <span>Reserve a Table</span>
                </Button>
              </div>
            </div>
          </article>
        ))}
      </div>
      )}

      {/* Reserve a Table Modal */}
      {selectedBranch ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          className="motion-safe:animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-stone-950/60 p-4 backdrop-blur-xs"
          onClick={closeModal}
        >
          <div
            className="motion-safe:animate-scale-in max-h-[90svh] w-full max-w-md overflow-y-auto rounded-xl border border-stone-200 bg-white p-5 shadow-xl sm:p-7 dark:border-stone-800 dark:bg-stone-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-amber-800 dark:text-amber-400">
                  Table Reservation
                </p>
                <h3
                  id="reserve-modal-title"
                  className="mt-1 font-serif text-2xl font-medium text-[#2C1E16] dark:text-stone-100"
                >
                  {selectedBranch.city}
                </h3>
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  {selectedBranch.neighborhood}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close reservation dialog"
                className="rounded-lg p-1.5 text-stone-400 hover:bg-stone-100 hover:text-stone-700 dark:hover:bg-stone-800 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {confirmation ? (
              <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50/70 p-5 text-center dark:border-amber-800/70 dark:bg-amber-950/40">
                <CheckCircle2 className="mx-auto h-9 w-9 text-amber-700 dark:text-amber-500" />
                <h4 className="mt-3 font-serif text-xl font-medium text-[#2C1E16] dark:text-stone-100">
                  Table reserved
                </h4>
                <p className="mt-2 text-sm text-stone-600 dark:text-stone-300">
                  We have reserved a table for{' '}
                  <strong className="font-semibold">{confirmation.guests} guests</strong> on{' '}
                  {confirmation.date} at {confirmation.time}.
                </p>
                <p className="mt-3 text-xs font-medium tabular-nums text-stone-500 dark:text-stone-400">
                  Booking Reference: {confirmation.refCode}
                </p>
                <div className="mt-5">
                  <Button variant="primary" className="w-full" onClick={closeModal}>
                    Done
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                    placeholder="Priya Sharma"
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="res-phone"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Phone Number
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState((s) => ({ ...s, phone: e.target.value }))}
                    placeholder="+91 98200 12345"
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Date
                    </label>
                    <input
                      id="res-date"
                      type="date"
                      min={todayISO()}
                      value={formState.date}
                      onChange={(e) => setFormState((s) => ({ ...s, date: e.target.value }))}
                      className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      value={formState.guests}
                      onChange={(e) => setFormState((s) => ({ ...s, guests: e.target.value }))}
                      className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                    >
                      {['1', '2', '3', '4', '5', '6'].map((count) => (
                        <option key={count} value={count}>
                          {count} {count === '1' ? 'Guest' : 'Guests'}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-time"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Preferred Time
                  </label>
                  <select
                    id="res-time"
                    value={formState.time}
                    onChange={(e) => setFormState((s) => ({ ...s, time: e.target.value }))}
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>

                {formError ? (
                  <p className="text-xs font-medium text-red-700 dark:text-red-400">{formError}</p>
                ) : null}

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" className="flex-1" onClick={closeModal}>
                    Cancel
                  </Button>
                  <Button type="submit" variant="primary" className="flex-1">
                    Confirm Booking
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      ) : null}
    </div>
  );
}

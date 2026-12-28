import { useState } from 'react';
import { CheckCircle2, ChevronDown, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { FAQS } from '../data/menuData.js';

export default function Contact() {
  const [openFaqId, setOpenFaqId] = useState(FAQS[0].id);
  const [form, setForm] = useState({
    name: '',
    email: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim() || form.message.trim().length < 12) {
      next.message = 'Please include a short message (at least 12 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setSubmitted(false);
      return;
    }
    setErrors({});
    setSubmitted(true);
    setForm({
      name: '',
      email: '',
      topic: 'General Inquiry',
      message: '',
    });
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <SectionHeader
        badge="Contact"
        title="Get in touch or book catering"
        subtitle="Questions about our beans, wholesale roasting, or bringing our espresso bar to your next gathering? Write to our team below."
      />

      <div className="mt-8 grid grid-cols-1 gap-8 sm:mt-10 lg:grid-cols-5 lg:gap-10">
        {/* Form Column */}
        <div className="lg:col-span-3">
          <div className="rounded-xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-stone-800 dark:bg-stone-900">
            {submitted ? (
              <div className="mb-6 flex items-start gap-3 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-[#2C1E16] dark:border-amber-800/70 dark:bg-amber-950/40 dark:text-stone-100">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-500" />
                <div>
                  <p className="font-semibold">Message sent</p>
                  <p className="mt-0.5 text-stone-600 dark:text-stone-300">
                    Thank you for reaching out. Our hospitality team usually responds within one business day.
                  </p>
                </div>
              </div>
            ) : null}

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Siddharth Rao"
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-500"
                  />
                  {errors.name ? (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                      {errors.name}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-500"
                  />
                  {errors.email ? (
                    <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                      {errors.email}
                    </p>
                  ) : null}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={form.topic}
                  onChange={(e) => setForm((f) => ({ ...f, topic: e.target.value }))}
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                >
                  <option>General Inquiry</option>
                  <option>Event &amp; Office Catering</option>
                  <option>Wholesale Coffee Beans</option>
                  <option>Feedback</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  placeholder="Tell us about your event date, guest count, or question..."
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-500"
                />
                {errors.message ? (
                  <p className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                    {errors.message}
                  </p>
                ) : null}
              </div>

              <Button type="submit" variant="primary" size="lg">
                Send Inquiry
              </Button>
            </form>
          </div>
        </div>

        {/* Direct Info Column */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1 lg:content-start lg:gap-6">
          <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900">
            <h2 className="font-serif text-xl font-medium text-[#2C1E16] dark:text-stone-100">
              Roastery Desk
            </h2>
            <div className="mt-4 space-y-3.5 text-sm text-stone-600 dark:text-stone-300">
              <p className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-500" />
                <span>hello@roastandritual.in</span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-500" />
                <span className="tabular-nums">+91 20 4851 2290</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-500" />
                <span>Lane 6, North Main Road, Koregaon Park, Pune 411001</span>
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-100/70 p-6 dark:border-stone-800 dark:bg-stone-900/60">
            <h3 className="font-serif text-lg font-medium text-[#2C1E16] dark:text-stone-100">
              Mobile Espresso Bar
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Hosting a launch, wedding brunch, or studio gathering? We bring our
              commercial espresso setup, baristas, and freshly baked pastry trays
              for 25 to 250 guests.
            </p>
          </div>
        </div>
      </div>

      {/* FAQ Accordion */}
      <section className="mt-16 border-t border-stone-200 pt-14 dark:border-stone-800">
        <SectionHeader
          badge="FAQ"
          title="Frequently asked questions"
          subtitle="Quick answers about plant milks, roasting, pickup orders, and private catering."
        />

        <div className="mt-8 divide-y divide-stone-200 rounded-xl border border-stone-200 bg-white dark:divide-stone-800 dark:border-stone-800 dark:bg-stone-900">
          {FAQS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 px-4 py-4 text-left text-sm transition-colors hover:bg-stone-50 sm:px-6 sm:py-5 sm:text-base dark:hover:bg-stone-800/50 cursor-pointer"
                >
                  <span className="font-medium text-[#2C1E16] dark:text-stone-100">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-stone-500 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-4 pb-4 text-sm leading-relaxed text-stone-600 sm:px-6 sm:pb-5 dark:text-stone-400">
                      {faq.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

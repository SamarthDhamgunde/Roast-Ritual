import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import Button from '../components/Button.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatINR, LOCATIONS, PICKUP_SLOTS } from '../data/menuData.js';

export default function Checkout() {
  const { items, subtotal, gst, total, updateQuantity, removeItem, clearCart } = useCart();
  const [branchId, setBranchId] = useState(LOCATIONS[0].id);
  const [pickupSlot, setPickupSlot] = useState(PICKUP_SLOTS[0]);
  const [customerName, setCustomerName] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(null);

  const selectedBranch = LOCATIONS.find((loc) => loc.id === branchId) || LOCATIONS[0];

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderId = `RR-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderPlaced({
      orderId,
      customerName: customerName.trim() || 'Guest',
      branch: `${selectedBranch.city} — ${selectedBranch.neighborhood}`,
      pickupSlot,
      items: [...items],
      subtotal,
      gst,
      total,
    });
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="motion-safe:animate-scale-in rounded-xl border border-stone-200 bg-white p-8 text-center dark:border-stone-800 dark:bg-stone-900">
          <CheckCircle2 className="mx-auto h-12 w-12 text-amber-700 dark:text-amber-500" />
          <p className="mt-4 text-xs font-medium tracking-wide text-amber-800 dark:text-amber-400">
            Order Confirmed
          </p>
          <h1 className="mt-1 font-serif text-3xl font-medium text-[#2C1E16] dark:text-stone-100">
            Thank you, {orderPlaced.customerName}
          </h1>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Your order is being freshly prepared for pickup at{' '}
            <strong className="font-medium text-[#2C1E16] dark:text-stone-100">
              {orderPlaced.branch}
            </strong>
            .
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 rounded-lg border border-stone-200 bg-stone-50 p-4 text-left text-sm sm:grid-cols-2 dark:border-stone-800 dark:bg-stone-950">
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">Order ID</p>
              <p className="mt-0.5 font-semibold tabular-nums text-[#2C1E16] dark:text-stone-100">
                {orderPlaced.orderId}
              </p>
            </div>
            <div>
              <p className="text-xs text-stone-500 dark:text-stone-400">Pickup Window</p>
              <p className="mt-0.5 font-semibold text-[#2C1E16] dark:text-stone-100">
                {orderPlaced.pickupSlot}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-stone-200 pt-5 text-left dark:border-stone-800">
            <h2 className="text-sm font-semibold text-[#2C1E16] dark:text-stone-100">
              Order Summary
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-stone-600 dark:text-stone-400">
              {orderPlaced.items.map((entry) => (
                <li key={entry.cartKey} className="flex justify-between gap-4">
                  <span>
                    {entry.quantity}× {entry.name} ({entry.size}
                    {entry.milk ? `, ${entry.milk}` : ''}
                    {entry.extraAddon ? ', Extra Add-on' : ''})
                  </span>
                  <span className="shrink-0 tabular-nums font-medium text-[#2C1E16] dark:text-stone-100">
                    {formatINR(entry.unitPrice * entry.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-4 space-y-1.5 border-t border-stone-200 pt-3 text-sm dark:border-stone-800">
              <div className="flex justify-between text-stone-600 dark:text-stone-400">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatINR(orderPlaced.subtotal)}</span>
              </div>
              <div className="flex justify-between text-stone-600 dark:text-stone-400">
                <span>GST (5%)</span>
                <span className="tabular-nums">{formatINR(orderPlaced.gst)}</span>
              </div>
              <div className="flex justify-between pt-1 text-base font-semibold text-[#2C1E16] dark:text-stone-100">
                <span>Total Paid (Pickup)</span>
                <span className="tabular-nums">{formatINR(orderPlaced.total)}</span>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/menu" variant="primary">
              Order Again
            </Button>
            <Button to="/" variant="outline">
              Back to Home
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
      <SectionHeader
        badge="Bag & Checkout"
        title="Your pickup order"
        subtitle="Review your customized drinks and pastries, choose a branch and pickup time, and confirm your order."
        action={
          items.length > 0 ? (
            <Button variant="outline" size="sm" onClick={clearCart}>
              <Trash2 className="h-3.5 w-3.5" />
              <span>Clear Cart</span>
            </Button>
          ) : null
        }
      />

      {items.length === 0 ? (
        <div className="mt-10 rounded-xl border border-stone-200 bg-white px-6 py-16 text-center dark:border-stone-800 dark:bg-stone-900">
          <ShoppingBag className="mx-auto h-10 w-10 text-stone-400" />
          <h2 className="mt-4 font-serif text-2xl font-medium text-[#2C1E16] dark:text-stone-100">
            Your bag is empty
          </h2>
          <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">
            Explore our freshly roasted espresso, non-coffee drinks, and morning pastries.
          </p>
          <div className="mt-6">
            <Button to="/menu" variant="primary">
              Browse Menu
            </Button>
          </div>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:items-start">
          {/* Cart Items */}
          <div className="space-y-4 lg:col-span-2">
            {items.map((entry) => (
              <div
                key={entry.cartKey}
                className="flex flex-col gap-4 rounded-xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-center sm:p-5 dark:border-stone-800 dark:bg-stone-900"
              >
                <Link
                  to={`/menu/${entry.id}`}
                  className="aspect-[4/3] w-full shrink-0 overflow-hidden rounded-lg bg-stone-100 sm:aspect-auto sm:h-24 sm:w-28 dark:bg-stone-800"
                >
                  <img
                    src={entry.image}
                    alt={entry.name}
                    referrerPolicy="no-referrer"
                    className={`h-full w-full object-cover ${entry.imageClass || 'object-center'}`}
                  />
                </Link>

                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/menu/${entry.id}`}
                        className="font-serif text-lg font-medium text-[#2C1E16] hover:text-amber-800 dark:text-stone-100 dark:hover:text-amber-400"
                      >
                        {entry.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-stone-500 dark:text-stone-400">
                        {entry.size}
                        {entry.milk ? ` · ${entry.milk}` : ''}
                        {entry.extraAddon ? ' · Extra Shot / Whipped Cream' : ''}
                      </p>
                    </div>
                    <p className="shrink-0 text-sm font-semibold tabular-nums text-[#2C1E16] dark:text-stone-100">
                      {formatINR(entry.unitPrice * entry.quantity)}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 dark:border-stone-700 dark:bg-stone-950">
                      <button
                        type="button"
                        onClick={() => updateQuantity(entry.cartKey, -1)}
                        aria-label={`Decrease quantity of ${entry.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-stone-600 hover:text-[#2C1E16] dark:text-stone-300 dark:hover:text-white cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[2rem] text-center text-xs font-semibold tabular-nums text-[#2C1E16] dark:text-stone-100">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(entry.cartKey, 1)}
                        aria-label={`Increase quantity of ${entry.name}`}
                        className="inline-flex h-8 w-8 items-center justify-center text-stone-600 hover:text-[#2C1E16] dark:text-stone-300 dark:hover:text-white cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(entry.cartKey)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-500 transition-colors hover:text-red-700 dark:text-stone-400 dark:hover:text-red-400 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bill Summary & Pickup Details */}
          <form
            onSubmit={handlePlaceOrder}
            className="rounded-xl border border-stone-200 bg-white p-5 sm:p-6 lg:sticky lg:top-24 dark:border-stone-800 dark:bg-stone-900"
          >
            <h2 className="font-serif text-xl font-medium text-[#2C1E16] dark:text-stone-100">
              Pickup Details
            </h2>

            <div className="mt-5 space-y-4">
              <div>
                <label
                  htmlFor="pickup-branch"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Cafe Branch
                </label>
                <select
                  id="pickup-branch"
                  value={branchId}
                  onChange={(e) => setBranchId(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                >
                  {LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.city} — {loc.neighborhood}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pickup-time"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Pickup Time
                </label>
                <select
                  id="pickup-time"
                  value={pickupSlot}
                  onChange={(e) => setPickupSlot(e.target.value)}
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3 py-2.5 text-sm text-[#2C1E16] focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:focus:border-amber-500"
                >
                  {PICKUP_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="pickup-name"
                  className="block text-xs font-medium text-stone-700 dark:text-stone-300"
                >
                  Name for Cup (Optional)
                </label>
                <input
                  id="pickup-name"
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Aarav"
                  className="mt-1.5 w-full rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-sm text-[#2C1E16] placeholder:text-stone-400 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-100 dark:placeholder:text-stone-500 dark:focus:border-amber-500"
                />
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-stone-200 pt-5 text-sm dark:border-stone-800">
              <div className="flex justify-between text-stone-600 dark:text-stone-400">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#2C1E16] dark:text-stone-100">
                  {formatINR(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-stone-600 dark:text-stone-400">
                <span>GST (5%)</span>
                <span className="tabular-nums font-medium text-[#2C1E16] dark:text-stone-100">
                  {formatINR(gst)}
                </span>
              </div>
              <div className="flex justify-between border-t border-stone-200 pt-3 text-base font-semibold text-[#2C1E16] dark:border-stone-800 dark:text-stone-100">
                <span>Total</span>
                <span className="tabular-nums">{formatINR(total)}</span>
              </div>
            </div>

            <div className="mt-6">
              <Button type="submit" variant="primary" size="lg" className="w-full">
                Place Order · {formatINR(total)}
              </Button>
              <p className="mt-3 text-center text-xs text-stone-500 dark:text-stone-400">
                Simulated pickup checkout — pay at the cafe counter.
              </p>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

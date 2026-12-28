import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, Check, Coffee, Minus, Plus, ShoppingBag } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import Badge from '../components/Badge.jsx';
import Button from '../components/Button.jsx';
import { ProductDetailSkeleton, Skeleton } from '../components/Skeleton.jsx';
import { useCart } from '../context/CartContext.jsx';
import {
  EXTRA_ADDON,
  formatINR,
  MENU_ITEMS,
  MILK_OPTIONS,
  SIZE_OPTIONS,
} from '../data/menuData.js';

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useCart();
  const item = MENU_ITEMS.find((entry) => entry.id === id);

  const imgRef = useRef(null);
  const [selectedSizeId, setSelectedSizeId] = useState(SIZE_OPTIONS[0].id);
  const [selectedMilkId, setSelectedMilkId] = useState(MILK_OPTIONS[0].id);
  const [extraAddon, setExtraAddon] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setSelectedSizeId(SIZE_OPTIONS[0].id);
    setSelectedMilkId(MILK_OPTIONS[0].id);
    setExtraAddon(false);
    setQuantity(1);
    setJustAdded(false);
    setImgError(false);
    setImgLoaded(false);
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 320);
    return () => clearTimeout(timer);
  }, [id]);

  useEffect(() => {
    if (!isLoading && imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setImgLoaded(true);
    }
  }, [isLoading, item?.image]);

  if (!item) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl font-medium text-[#2C1E16] dark:text-stone-100">
          Item not found
        </h1>
        <p className="mt-3 text-sm text-stone-600 dark:text-stone-400">
          The drink or pastry you are looking for is not on today&apos;s menu.
        </p>
        <div className="mt-6">
          <Button to="/menu" variant="primary">
            Back to Menu
          </Button>
        </div>
      </div>
    );
  }

  const selectedSize = SIZE_OPTIONS.find((opt) => opt.id === selectedSizeId) || SIZE_OPTIONS[0];
  const selectedMilk = item.hasMilkOption
    ? MILK_OPTIONS.find((opt) => opt.id === selectedMilkId) || MILK_OPTIONS[0]
    : null;

  const unitPrice =
    item.price +
    selectedSize.priceDelta +
    (selectedMilk ? selectedMilk.priceDelta : 0) +
    (extraAddon ? EXTRA_ADDON.priceDelta : 0);

  const lineTotal = unitPrice * quantity;

  const handleAddToCart = () => {
    addToCart(item, {
      size: selectedSize,
      milk: selectedMilk,
      extraAddon,
      unitPrice,
      quantity,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8 lg:py-14">
      <Link
        to="/menu"
        className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-stone-600 transition-colors hover:text-[#2C1E16] dark:text-stone-400 dark:hover:text-stone-100"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to Menu</span>
      </Link>

      {isLoading ? (
        <ProductDetailSkeleton />
      ) : (
        <div className="motion-safe:animate-fade-up mt-6 grid grid-cols-1 gap-8 sm:mt-8 lg:grid-cols-2 lg:gap-14">
          {/* Product Image */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-800 dark:bg-stone-900">
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                {!imgLoaded && !imgError ? (
                  <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
                ) : null}
                {!imgError ? (
                  <img
                    ref={imgRef}
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    onLoad={() => setImgLoaded(true)}
                    onError={() => {
                      setImgError(true);
                      setImgLoaded(true);
                    }}
                    className={`h-full w-full object-cover transition-opacity duration-500 ${
                      imgLoaded ? 'opacity-100' : 'opacity-0'
                    } ${item.imageClass || 'object-center'}`}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-stone-500 dark:text-stone-400">
                    <Coffee className="h-10 w-10" />
                    <span className="font-serif text-base">{item.name}</span>
                  </div>
                )}
              </div>
            </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
            <span>{item.notes}</span>
            <span>Ready in {item.prepTime}</span>
          </div>
        </div>

        {/* Customization Panel */}
        <div className="rounded-xl border border-stone-200 bg-white p-5 sm:p-7 lg:p-8 dark:border-stone-800 dark:bg-stone-900">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Badge variant="accent">{item.category}</Badge>
              <h1 className="mt-3 font-serif text-2xl font-medium tracking-tight text-[#2C1E16] sm:text-3xl lg:text-4xl dark:text-stone-100">
                {item.name}
              </h1>
            </div>
            <div className="text-left min-[380px]:text-right">
              <p className="text-xs text-stone-500 dark:text-stone-400">Starting at</p>
              <p className="font-serif text-2xl font-medium tabular-nums text-[#2C1E16] dark:text-stone-100">
                {formatINR(item.price)}
              </p>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-300">
            {item.description}
          </p>

          {/* Size Selection */}
          <fieldset className="mt-7 border-t border-stone-200 pt-6 sm:mt-8 dark:border-stone-800">
            <legend className="text-sm font-semibold text-[#2C1E16] dark:text-stone-100">
              Size
            </legend>
            <div className="mt-3 grid grid-cols-1 gap-2.5 min-[360px]:grid-cols-3 sm:gap-3">
              {SIZE_OPTIONS.map((option) => {
                const active = selectedSizeId === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedSizeId(option.id)}
                    className={`rounded-lg border px-3 py-3 text-left transition-all duration-150 cursor-pointer ${
                      active
                        ? 'border-amber-700 bg-amber-50 text-[#2C1E16] dark:border-amber-500 dark:bg-amber-950/50 dark:text-stone-100'
                        : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300 dark:hover:border-stone-600'
                    }`}
                  >
                    <p className="text-sm font-medium">{option.label}</p>
                    <p className="mt-0.5 text-xs tabular-nums text-stone-500 dark:text-stone-400">
                      {option.priceDelta === 0 ? '+₹0' : `+${formatINR(option.priceDelta)}`}
                    </p>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Milk / Base Selection (Drinks with Milk) */}
          {item.hasMilkOption ? (
            <fieldset className="mt-7 border-t border-stone-200 pt-6 dark:border-stone-800">
              <legend className="text-sm font-semibold text-[#2C1E16] dark:text-stone-100">
                Milk / Base Choice
              </legend>
              <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {MILK_OPTIONS.map((option) => {
                  const active = selectedMilkId === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedMilkId(option.id)}
                      className={`flex items-center justify-between rounded-lg border px-3.5 py-3 text-left transition-all duration-150 cursor-pointer ${
                        active
                          ? 'border-amber-700 bg-amber-50 text-[#2C1E16] dark:border-amber-500 dark:bg-amber-950/50 dark:text-stone-100'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950 dark:text-stone-300 dark:hover:border-stone-600'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-medium">{option.label}</p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">{option.note}</p>
                      </div>
                      <span className="shrink-0 text-xs font-medium tabular-nums text-stone-600 dark:text-stone-300">
                        {option.priceDelta === 0 ? 'Included' : `+${formatINR(option.priceDelta)}`}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ) : null}

          {/* Extra Add-on Checkbox */}
          <div className="mt-7 border-t border-stone-200 pt-6 dark:border-stone-800">
            <label className="flex cursor-pointer items-start justify-between gap-4 rounded-lg border border-stone-200 p-4 transition-colors hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600">
              <span className="flex items-start gap-3">
                <input
                  type="checkbox"
                  checked={extraAddon}
                  onChange={(e) => setExtraAddon(e.target.checked)}
                  className="mt-1 h-4 w-4 rounded border-stone-300 accent-amber-700 dark:accent-amber-500"
                />
                <span>
                  <span className="block text-sm font-medium text-[#2C1E16] dark:text-stone-100">
                    {EXTRA_ADDON.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-stone-500 dark:text-stone-400">
                    {EXTRA_ADDON.note}
                  </span>
                </span>
              </span>
              <span className="shrink-0 text-sm font-medium tabular-nums text-amber-800 dark:text-amber-400">
                +{formatINR(EXTRA_ADDON.priceDelta)}
              </span>
            </label>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="mt-8 border-t border-stone-200 pt-6 dark:border-stone-800">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm text-stone-600 dark:text-stone-400">Quantity</span>
              <div className="inline-flex items-center rounded-lg border border-stone-200 bg-stone-50 dark:border-stone-700 dark:bg-stone-950">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-stone-600 hover:text-[#2C1E16] dark:text-stone-300 dark:hover:text-white cursor-pointer"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="min-w-[2.5rem] text-center text-sm font-semibold tabular-nums text-[#2C1E16] dark:text-stone-100">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="inline-flex h-10 w-10 items-center justify-center text-stone-600 hover:text-[#2C1E16] dark:text-stone-300 dark:hover:text-white cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className="flex-1"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4" />
                    <span>Add to Cart · {formatINR(lineTotal)}</span>
                  </>
                )}
              </Button>
              <Button to="/checkout" variant="outline" size="lg">
                View Bag
              </Button>
            </div>
          </div>
        </div>
      </div>
      )}
    </div>
  );
}

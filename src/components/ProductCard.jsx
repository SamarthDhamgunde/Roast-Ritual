import { useEffect, useRef, useState } from 'react';
import { Coffee, Plus, SlidersHorizontal } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { formatINR } from '../data/menuData.js';
import Badge from './Badge.jsx';
import Button from './Button.jsx';
import { Skeleton } from './Skeleton.jsx';

export default function ProductCard({ item }) {
  const { addToCart } = useCart();
  const imgRef = useRef(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
    if (imgRef.current?.complete && imgRef.current?.naturalWidth > 0) {
      setImgLoaded(true);
    } else {
      setImgLoaded(false);
    }
  }, [item.image]);

  const handleQuickAdd = () => {
    addToCart(item, {
      size: { id: 'regular', label: 'Regular', priceDelta: 0 },
      milk: item.hasMilkOption ? { id: 'whole', label: 'Whole Milk', priceDelta: 0 } : null,
      extraAddon: false,
      unitPrice: item.price,
      quantity: 1,
    });
  };

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-stone-200 bg-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-stone-300 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:hover:border-stone-700 dark:hover:shadow-black/30">
      <Link
        to={`/menu/${item.id}`}
        className="relative block aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-800"
      >
        {!imgLoaded && !imgError ? (
          <Skeleton className="absolute inset-0 h-full w-full rounded-none" />
        ) : null}

        {!imgError ? (
          <div className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
            <img
              ref={imgRef}
              src={item.image}
              alt={`${item.name} — ${item.category} at Roast & Ritual`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
              onError={() => {
                setImgError(true);
                setImgLoaded(true);
              }}
              className={`h-full w-full object-cover transition-opacity duration-500 ${
                imgLoaded ? 'opacity-100' : 'opacity-0'
              } ${item.imageClass || 'object-center'}`}
            />
          </div>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-stone-100 text-stone-500 dark:bg-stone-800 dark:text-stone-400">
            <Coffee className="h-8 w-8" />
            <span className="font-serif text-sm">{item.name}</span>
          </div>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-2">
              <Badge variant="neutral">{item.category}</Badge>
            </div>
            <Link to={`/menu/${item.id}`} className="block">
              <h3 className="font-serif text-lg font-medium text-[#2C1E16] transition-colors group-hover:text-amber-800 sm:text-xl dark:text-stone-100 dark:group-hover:text-amber-400">
                {item.name}
              </h3>
            </Link>
          </div>
          <span className="shrink-0 pt-0.5 text-base font-semibold tabular-nums text-[#2C1E16] dark:text-stone-100">
            {formatINR(item.price)}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
          {item.shortDescription}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-stone-100 pt-4 dark:border-stone-800">
          <Button
            to={`/menu/${item.id}`}
            variant="outline"
            size="sm"
            className="min-w-[116px] flex-1"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 shrink-0" />
            <span>Customize</span>
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleQuickAdd}
            className="min-w-[120px] flex-1"
          >
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span>Add to Cart</span>
          </Button>
        </div>
      </div>
    </article>
  );
}

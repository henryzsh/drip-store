import { Star } from 'lucide-react';
import { formatBRL } from '@/utils/money';
import WishlistButton from '@/components/wishlist/WishlistButton';

function BuyBox({ id, name, reference, stars, rating, price, priceDiscount, description, onBuy, children }) {
  return (
    <div className="flex w-full flex-col gap-5">
      <div>
        <div className="mb-2 flex items-start justify-between gap-3">
          <h1 className="text-[32px] font-bold leading-tight text-dark-gray">{name}</h1>
          <WishlistButton id={id} name={name} className="shrink-0" />
        </div>
        <p className="text-xs text-dark-gray-3">{reference}</p>
      </div>

      <div className="flex items-center gap-2">
        <div className="flex gap-1" aria-hidden>
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              size={16}
              className={i < Math.floor(stars) ? 'fill-warning text-warning' : 'text-warning'}
            />
          ))}
        </div>
        <span className="flex items-center gap-1 rounded bg-warning px-2 py-1 text-sm font-bold text-white">
          {stars}
          <Star size={14} className="fill-white text-white" />
        </span>
        <span className="text-sm text-light-gray">({rating} avaliações)</span>
      </div>

      <div className="flex items-baseline gap-2">
        <span className="text-[32px] font-bold leading-none text-dark-gray-2">
          {formatBRL(priceDiscount || price)}
        </span>
        {!!priceDiscount && (
          <span className="text-base text-light-gray-2 line-through">{formatBRL(price)}</span>
        )}
      </div>

      <div>
        <p className="mb-2 text-sm font-bold text-light-gray">Descrição do produto</p>
        <p className="text-sm leading-relaxed text-dark-gray-2">{description}</p>
      </div>

      {children}

      <button
        type="button"
        onClick={onBuy}
        className="h-12 w-full cursor-pointer rounded bg-warning text-base font-bold text-white transition-colors duration-300 hover:bg-warning-hover md:w-55"
      >
        COMPRAR
      </button>
    </div>
  );
}

export default BuyBox;

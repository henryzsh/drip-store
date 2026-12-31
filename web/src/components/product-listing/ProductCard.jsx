import { Link } from 'react-router-dom';
import { formatBRL } from '@/utils/money';
import WishlistButton from '@/components/wishlist/WishlistButton';

function ProductCard({ id, badge, name, image, category, categories, price, priceDiscount, stock }) {
  const isShoe = categories.some(({ value }) => value === 'tenis');

  const label = stock === 0 ? 'Esgotado' : badge;

  return (
    <div className="relative overflow-hidden rounded-lg">

      {label && (
        <div
          className="absolute top-0 left-0 m-3 text-xs text-dark-gray-2 font-bold py-1 xl:py-2 px-2 xl:px-3 rounded-full z-10"
          style={{ background: '#E7FF86' }}
        >
          {label}
        </div>
      )}

      <WishlistButton id={id} name={name} className="absolute top-0 right-0 z-10 m-3" />

      <Link to={`/produto/${id}`} className="flex flex-col no-underline!" title={name}>

        <figure
          className="flex justify-center items-center aspect-[292/321] m-0 p-3 xl:p-5 bg-white rounded"
          style={{ boxShadow: '6px 16px 30px 0px #6962620D' }}
        >
          <img
            loading="lazy"
            src={image}
            alt={name}
            className="w-full h-full object-contain"
            style={{ transform: isShoe ? 'rotate(-20deg)' : undefined }}
          />
        </figure>

        <div className="py-2 md:py-3 px-2 pb-5 z-10 relative cursor-pointer">
          <h3 className="text-xs! text-light-gray! font-bold m-0 mb-1">
            {category.name}
          </h3>
          <h2 className="text-base! xl:text-xl! font-normal text-dark-gray-2! m-0 mb-2 truncate">
            {name}
          </h2>

          <div className="flex flex-wrap gap-x-2 text-base xl:text-2xl font-bold text-dark-gray">
            {priceDiscount ? (
              <>
                <span className="font-normal text-light-gray line-through">
                  {formatBRL(price)}
                </span>
                <span>{formatBRL(priceDiscount)}</span>
              </>
            ) : (
              <span>{formatBRL(price)}</span>
            )}
          </div>
        </div>

      </Link>
    </div>
  );
}

export default ProductCard;

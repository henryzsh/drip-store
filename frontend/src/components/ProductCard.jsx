import { Link } from 'react-router-dom';

const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(Number(value))

function ProductCard({ id, badge, name, image, category, price, price2 }) {
  return (
    <div className="relative overflow-hidden rounded-lg">

      {badge && (
        <div
          className="absolute top-0 left-0 m-3 text-xs text-dark-gray-2 font-bold py-1 xl:py-2 px-2 xl:px-3 rounded-full z-10"
          style={{ background: '#E7FF86' }}
        >
          {badge}
        </div>
      )}

      <Link to={`/produto/${id}`} className="flex flex-col no-underline!" title={name}>

        <figure
          className="flex justify-center items-center h-48 xl:h-68 m-0 p-3 xl:p-5 bg-white rounded-sm"
          style={{ boxShadow: '6px 16px 30px 0px #6962620D' }}
        >
          <img
            src={image}
            alt={name}
            className="object-contain"
            style={{ transform: 'rotate(-20deg)' }}
          />
        </figure>

        <div className="py-2 md:py-3 px-2 pb-5 z-10 relative cursor-pointer">
          <h3 className="text-base! text-light-gray! font-semibold m-0 mb-1">
            {category?.name || category}
          </h3>
          <h2 className="text-xl! font-medium text-dark-gray-2! m-0 mb-2 truncate">
            {name}
          </h2>

          <div className="text-base! xl:text-xl font-bold text-dark-gray-3">
            {price2 ? (
              <>
                <span className="font-semibold text-light-gray mr-2 line-through">
                  {formatBRL(price)}
                </span>
                <span>{formatBRL(price2)}</span>
              </>
            ) : (
              <span>{formatBRL(price)}</span>
            )}
          </div>
        </div>

      </Link>
    </div>
  );
};

export default ProductCard;
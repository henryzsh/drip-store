import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShoppingCart, Star, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatPriceParts } from '../../utils/formatPriceParts';
import CartToast from './CartToast';
import ProductOptions from './ProductOptions';

function BuyBox({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [toast, setToast] = useState(false);

  const sizes = product.sizes ?? []
  const colors = product.colors ?? []

  const [selectedSize, setSelectedSize] = useState(sizes[2] ?? sizes[0] ?? null);
  const [selectedColor, setSelectedColor] = useState(colors[1] ?? colors[0] ?? null);

  const original = formatPriceParts(product.price)
  const discount = product.price2 ? formatPriceParts(product.price2) : null


  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(false), 4000);
    return () => clearTimeout(timer);
  }, [toast])

  const handleBuy = () => {
    addToCart({ ...product, selectedSize, selectedColor })
    setToast(true);
  }

  return (
    <div className="relative xl:pl-3 w-full flex flex-col gap-3 p-2">

      {toast && (
        <CartToast
          productName={product.name}
          onClose={() => setToast(false)}
          onNavigate={() => navigate("/carrinho")}
        />
      )}

      <h1 className="text-4xl font-bold m-0 leading-tight truncate w-full">
        {product.name}
      </h1>

      <div className="text-sm text-light-gray">
        {product.category.name} | {product.brand.name} |{' '}
        <span className="font-medium">REF:</span> {product.code || '38416711'}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              size={16}
              className={i < Math.floor(product.rating || 4.7) ? 'text-warning fill-warning' : 'text-warning'}
            />
          ))}
        </div>
        <div
          className="flex items-center bg-warning text-white text-sm font-bold gap-1"
          style={{ padding: '.3rem .7rem', borderRadius: '.3rem' }}
        >
          {product.rating || 4.7}
          <Star size={12} className="fill-white text-white" />
        </div>
        <span className="text-sm text-light-gray">({product.reviews || 90} avaliações)</span>
      </div>

      <div className="flex items-baseline text-sm font-bold">
        {discount ? (
          <>
            <span className="ml-1 font-semibold text-dark-gray-2">{discount.symbol}</span>
            <span className="text-4xl">{discount.integer}</span>
            <span>{discount.cents}</span>
            <span className="ml-2 text-light-gray line-through">
              {original.integer}{original.cents}
            </span>
          </>
        ) : (
          <>
            <span className="text-sm">{original.symbol}</span>
            <span className="text-3xl">{original.integer}</span>
            <span className="text-sm">{original.cents}</span>
          </>
        )}
      </div>

      <div className="text-base">
        <p className="font-semibold text-dark-gray-3 m-0 mb-2">Descrição do produto</p>
        <p className="font-normal text-dark-gray-2 m-0">{product.description}</p>
      </div>

      <ProductOptions
        sizes={sizes}
        colors={colors}
        selectedSize={selectedSize}
        selectedColor={selectedColor}
        onSizeChange={setSelectedSize}
        onColorChange={setSelectedColor}
      />

      <button
        onClick={handleBuy}
        className="w-full flex items-center justify-center gap-2 bg-warning hover:bg-yellow-400 text-white font-bold text-base py-3 rounded border-none cursor-pointer transition-colors duration-300"
      >
        <ShoppingCart size={20} />
        COMPRAR
      </button>

    </div>
  );
}

export default BuyBox;
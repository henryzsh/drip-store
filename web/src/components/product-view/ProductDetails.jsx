import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '@/context/CartContext';
import { getRemainingStock } from '@/utils/cart';
import Gallery from '@/components/ui/Gallery';
import BuyBox from './BuyBox';
import CartToast from './CartToast';
import ProductOptions from './ProductOptions';

function ProductDetails({ product }) {
  const navigate = useNavigate();
  const { addToCart, cartItems } = useCart();
  const { sizes = [], colors = [] } = product;

  const [toast, setToast] = useState(false);
  const [selectedSize, setSelectedSize] = useState(sizes[2] ?? sizes[0] ?? null);
  const [selectedColor, setSelectedColor] = useState(colors[1] ?? colors[0] ?? null);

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
    <div className="flex flex-col gap-8 xl:flex-row xl:gap-10">
      {toast && (
        <CartToast
          productName={product.name}
          onClose={() => setToast(false)}
          onNavigate={() => navigate("/carrinho")}
        />
      )}

      <div className="w-full xl:w-[700px] xl:shrink-0">
        <Gallery
          images={product.photos.map(({ image, bgcolor }) => ({ src: image, bgcolor, alt: product.name }))}
          width="700px"
          height="570px"
          radius="4px"
          showThumbs
        />
      </div>

      <BuyBox
        id={product.id}
        name={product.name}
        reference={`${product.category.name} | ${product.brand.name} | REF: ${product.code}`}
        stars={product.rating}
        rating={product.reviews}
        price={product.price}
        priceDiscount={product.priceDiscount}
        description={product.description}
        stock={product.stock}
        remaining={getRemainingStock(product, cartItems)}
        onBuy={handleBuy}
      >
        <ProductOptions
          title="Tamanho"
          options={sizes}
          shape="square"
          radius="4px"
          type="text"
          value={selectedSize}
          onChange={setSelectedSize}
        />
        <ProductOptions
          title="Cor"
          options={colors}
          shape="circle"
          type="color"
          value={selectedColor}
          onChange={setSelectedColor}
        />
      </BuyBox>
    </div>
  );
}

export default ProductDetails;

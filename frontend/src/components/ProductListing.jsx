import { useState } from 'react';
import ProductCard from '../components/ProductCard';

function ProductListing({ data = [], numProducts = 0 }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const numProductsToShow = parseInt(numProducts, 10)
  const productsToShow = numProductsToShow > 0 ? data.slice(0, numProductsToShow) : data

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
      {productsToShow.map((product, index) => (
        <div
          key={product.id || index}
          onMouseEnter={() => setHoveredIndex(index)}
          onMouseLeave={() => setHoveredIndex(null)}
          style={{
            transform: hoveredIndex === index
              ? 'translateY(-0.5rem) scale(1.05)'
              : 'translateY(0) scale(1)',
            transition: 'transform 0.3s ease',
          }}
        >
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  );
};

export default ProductListing;
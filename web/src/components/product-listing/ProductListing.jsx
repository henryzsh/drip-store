import ProductCard from './ProductCard';

const gridColumns = {
  3: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-[repeat(3,292px)]',
  4: 'grid-cols-2 md:grid-cols-3 xl:grid-cols-[repeat(4,292px)]',
}

function ProductListing({ products = [], columns = 4 }) {
  return (
    <div className={`grid gap-x-4 gap-y-6 xl:justify-between xl:gap-x-0 ${gridColumns[columns]}`}>
      {products.map((product) => (
        <div
          key={product.id}
          className="min-w-0 transition-transform duration-300 hover:-translate-y-2"
        >
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  );
}

export default ProductListing;

import { useState } from 'react';
import CategoryCard from './CategoryCard';

function CategoryListing({ data = [] }) {
  const [hoverIndex, setHoverIndex] = useState(null);

  return (
    <div className="flex flex-wrap justify-center gap-y-6 md:grid md:grid-cols-5 md:max-w-4xl md:mx-auto items-center py-3">
      {data.map((category, i) => (
        <div
          key={category.name}
          className="w-1/3 md:w-auto"
          onMouseEnter={() => setHoverIndex(i)}
          onMouseLeave={() => setHoverIndex(null)}
          style={{
            transform: hoverIndex === i
              ? 'translateY(-0.5rem) scale(1.05)'
              : 'translateY(0) scale(1)',
            transition: 'transform 0.3s ease',
          }}
        >
          <CategoryCard
            {...category}
            isActive={hoverIndex === i || (hoverIndex === null && i === 0)}
            onMouseEnter={() => setHoverIndex(i)}
            onMouseLeave={() => setHoverIndex(null)}
          />
        </div>
      ))}
    </div>
  );
}

export default CategoryListing;
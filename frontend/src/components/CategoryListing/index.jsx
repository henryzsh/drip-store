import { useState } from 'react';
import CategoryCard from './CategoryCard';

function CategoryListing({ data = [] }) {
  const [hoverIndex, setHoverIndex] = useState(null)

  return (
    <div className="scroll-container flex overflow-x-auto md:grid md:grid-cols-5 md:overflow-visible md:max-w-4xl md:mx-auto items-center h-43">
      {data.map((category, index) => (
        <div
          key={index}
          onMouseEnter={() => setHoverIndex(index)}
          onMouseLeave={() => setHoverIndex(null)}
          style={{
            transform: hoverIndex === index
              ? 'translateY(-0.5rem) scale(1.05)'
              : 'translateY(0) scale(1)',
            transition: 'transform 0.3s ease',
          }}
        >
          <CategoryCard
            {...category}
            index={index}
            hoverIndex={hoverIndex}
            setHoverIndex={setHoverIndex}
          />
        </div>
      ))}
    </div>
  );
};

export default CategoryListing;
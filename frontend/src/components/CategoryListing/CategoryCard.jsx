import { Link } from 'react-router-dom';

function CategoryCard({ name, image, link, index, hoverIndex, setHoverIndex }) {
  const isActive = hoverIndex === null ? index === 0 : hoverIndex === index

  return (
    <Link
      to={link}
      className="flex flex-col items-center text-center px-3 xl:px-0 no-underline!"
      title={name}
      onMouseEnter={() => setHoverIndex(index)}
      onMouseLeave={() => setHoverIndex(null)}
    >
      <figure
        className="flex justify-center items-center bg-white rounded-full w-24 xl:w-28 h-24 xl:h-28 m-0"
        style={{
          boxShadow: isActive ? '0px 4px 25px 0px #0000000D' : 'none',
        }}
      >
        <img
          src={image}
          alt={name}
          style={{
            filter: isActive ? 'none' : 'grayscale(100%) brightness(1.5)',
            transform: isActive ? 'scale(1.05)' : 'scale(1)',
            transition: 'filter 0.3s ease, transform 0.3s ease',
          }}
        />
      </figure>

      <figcaption
        className="pb-0 relative cursor-pointer text-base font-semibold m-0"
        style={{
          color: isActive ? '#C92071' : '#1F1F1F',
          transform: isActive ? 'scale(1.05)' : 'scale(1)',
          transition: 'color 0.3s ease-in-out, transform 0.3s ease-in-out',
          marginTop: '-5px',
        }}
      >
        {name}
      </figcaption>
    </Link>
  );
};

export default CategoryCard;
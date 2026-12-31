import { Link } from 'react-router-dom';

function CollectionCard({ badge, name, label, image, link, width, rotate, top, left }) {
  return (
    <div className="relative h-56 xl:h-60 overflow-hidden rounded bg-sky-100 shadow-md">
      <Link to={link} title={name} className="block h-full relative">

        {badge && (
          <div
            className="text-black absolute top-0 left-0 m-4 text-xs font-bold py-2 px-4 rounded-full z-10"
            style={{ backgroundColor: '#E7FF86' }}
          >
            {badge}
          </div>
        )}

        <div className="mt-2 absolute left-0 bottom-0 w-full p-4 z-10">
          <h3 className="text-dark-gray-2 text-4xl font-bold mt-0 mb-4  w-50 leading-tight">
            {name}
          </h3>
          <span
            className="inline-block px-5 font-bold text-center bg-white text-brand-primary shadow-sm hover:bg-brand-primary! hover:text-white! transition-colors duration-300 cursor-pointer rounded-lg py-2"
          >
            {label}
          </span>
        </div>
        <img
          loading="lazy"
          src={image}
          alt={`Imagem de ${name}`}
          className="absolute"
          style={{
            width: `${width}%`,
            transform: `rotate(${rotate}deg)`,
            top: `${top}rem`,
            left: `${left}rem`,
          }}
        />
      </Link>
    </div>
  );
}

export default CollectionCard;

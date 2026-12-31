import { Link } from 'react-router-dom';
import Gallery from './Gallery';

function HeroSlide({ subtitle, title, description, link, label, src }) {
  return (
    <div className="relative mx-auto flex h-full min-h-140 max-w-7xl lg:min-h-0 flex-col-reverse items-center justify-center gap-6 px-10 pb-14 pt-6 lg:flex-row lg:justify-between lg:px-16 lg:py-10">
      <div className="z-10 flex w-full flex-col items-center text-center lg:w-[45%] lg:items-start lg:text-left">
        <span className="mb-2 text-base font-bold text-brand-primary">{subtitle}</span>
        <h2 className="mb-4 text-4xl font-bold leading-none text-dark-gray xl:text-6xl">{title}</h2>
        <p className="mb-8 max-w-md text-base leading-relaxed text-dark-gray-2 xl:text-lg">{description}</p>
        <Link
          to={link}
          className="flex h-12 w-full items-center justify-center rounded bg-brand-primary text-base font-bold text-white transition-colors duration-300 hover:bg-brand-tertiary lg:w-55"
        >
          {label}
        </Link>
      </div>

      <div className="z-10 flex w-full items-center justify-center lg:w-1/2">
        <img
          src={src}
          alt={title}
          className="h-50 w-auto max-w-full rotate-335 object-contain drop-shadow-lg md:h-70 xl:h-90"
        />
      </div>

      <div
        className="absolute right-0 top-10 hidden h-36 w-36 rounded-full xl:block"
        style={{
          backgroundImage: 'radial-gradient(#F6AA1C 1.5px, transparent 1.5px)',
          backgroundSize: '12px 12px',
        }}
      />
    </div>
  );
}

function HeroSlider({ items }) {
  return (
    <div className="bg-light-gray-3">
      <Gallery
        images={items}
        width="1440px"
        height="681px"
        showDots
        renderSlide={(item) => <HeroSlide {...item} />}
      />
    </div>
  );
}

export default HeroSlider;

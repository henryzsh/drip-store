import { Link } from 'react-router-dom';
import Gallery from './Gallery';

function HeroSlide({ subtitle, title, icon: Icon, description, link, label, src }) {
  return (
    <div className="relative mx-auto flex h-full min-h-140 max-w-7xl lg:min-h-0 flex-col-reverse items-center justify-center gap-8 px-10 pb-14 pt-8 md:gap-16 md:pt-16 lg:flex-row lg:gap-6 lg:justify-between lg:px-16 lg:py-10">
      <div className="z-10 flex w-full flex-col items-center text-center lg:w-[45%] lg:items-start lg:text-left">
        <span className="mb-2 text-base font-bold text-brand-primary">{subtitle}</span>
        <h2 className="mb-4 text-4xl font-bold leading-none text-dark-gray xl:text-6xl">
          {title} <Icon className="inline-block size-[0.8em] align-[-0.08em] text-brand-primary" aria-hidden />
        </h2>
        <p className="mb-8 max-w-md text-base leading-relaxed text-dark-gray-2 xl:text-lg">{description}</p>
        <Link
          to={link}
          className="flex h-12 w-full items-center justify-center rounded bg-brand-primary text-base font-bold text-white transition-colors duration-300 hover:bg-brand-tertiary lg:w-55"
        >
          {label}
        </Link>
      </div>

      <div className="relative flex w-full items-center justify-center lg:w-1/2">
        <div
          className="absolute left-1/2 top-1/2 size-60 -translate-x-1/2 -translate-y-1/2 rounded-full md:size-80 xl:size-115"
          style={{
            backgroundImage: 'radial-gradient(#F6AA1C 2px, transparent 2px)',
            backgroundSize: '16px 16px',
          }}
        />
        <img
          src={src}
          alt={title}
          className="relative h-50 w-auto max-w-full rotate-335 object-contain drop-shadow-lg md:h-70 xl:h-90"
        />
      </div>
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

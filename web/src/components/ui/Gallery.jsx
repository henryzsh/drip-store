import { useState } from 'react';
import arrowLeft from '@/assets/icons/arrow-left.svg';
import arrowRight from '@/assets/icons/arrow-right.svg';

const arrowClass = "absolute top-1/2 z-20 flex h-12 w-10 -translate-y-1/2 items-center justify-center cursor-pointer transition-opacity hover:opacity-60 disabled:cursor-default disabled:opacity-20"

function Gallery({
  images = [],
  width = '1440px',
  height = '681px',
  radius = '0px',
  className = '',
  showThumbs = false,
  showDots = false,
  renderSlide,
}) {
  const [index, setIndex] = useState(0);

  if (!images.length) return null;

  return (
    <div className={`mx-auto w-full ${className}`} style={{ maxWidth: width }}>
      <div className="relative">
        {/* slide com texto não cabe na proporção em tela pequena, então só a segue a partir de lg */}
        <div
          className={`w-full overflow-hidden ${renderSlide ? 'lg:aspect-(--gallery-ratio)' : 'aspect-(--gallery-ratio)'}`}
          style={{
            '--gallery-ratio': `${parseInt(width, 10)} / ${parseInt(height, 10)}`,
            borderRadius: radius,
          }}
        >
          <div
            className="flex h-full transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
          >
            {images.map((image, i) => (
              <div
                key={i}
                inert={i === index ? undefined : ''}
                className="relative w-full shrink-0"
                style={{ backgroundColor: image.bgcolor }}
              >
                {renderSlide ? renderSlide(image) : (
                  <img
                    src={image.src}
                    alt={image.alt || `Imagem ${i + 1}`}
                    className={`absolute inset-0 h-full w-full ${image.bgcolor ? 'object-contain p-8 md:p-14' : 'object-cover'}`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setIndex(index - 1)}
          disabled={index === 0}
          aria-label="Imagem anterior"
          className={`${arrowClass} left-0 md:left-3`}
        >
          <img src={arrowLeft} alt="" />
        </button>
        <button
          type="button"
          onClick={() => setIndex(index + 1)}
          disabled={index === images.length - 1}
          aria-label="Próxima imagem"
          className={`${arrowClass} right-0 md:right-3`}
        >
          <img src={arrowRight} alt="" />
        </button>

        {showDots && (
          <div className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-3">
            {images.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Ir para slide ${i + 1}`}
                aria-current={i === index}
                className={`h-3 w-3 cursor-pointer rounded-full transition-colors duration-300 ${i === index ? 'bg-brand-primary' : 'bg-light-gray-2 hover:bg-brand-primary'}`}
              />
            ))}
          </div>
        )}
      </div>

      {showThumbs && (
        <div className="mt-4 flex gap-2 md:gap-4">
          {images.map((image, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Selecionar imagem ${i + 1}`}
              aria-current={i === index}
              className={`aspect-[117/95] max-w-[117px] flex-1 cursor-pointer overflow-hidden border-2 ${i === index ? 'border-brand-primary' : 'border-transparent'}`}
              style={{ backgroundColor: image.bgcolor, borderRadius: radius }}
            >
              <img
                src={image.src}
                alt=""
                className={`h-full w-full ${image.bgcolor ? 'object-contain p-1 md:p-2' : 'object-cover'}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Gallery;

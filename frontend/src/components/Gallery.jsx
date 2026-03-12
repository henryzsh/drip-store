import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

function Gallery({ product = {}, products }) {
  const photos = Array.isArray(product.photos) ? product.photos : []
  const [currentIndex, setCurrentIndex] = useState(0)
  const [fade, setFade] = useState(true)

  const changeImage = (index) => {
    setFade(false)
    setTimeout(() => {
      setCurrentIndex(index)
      setFade(true)
    }, 300)
  }

  const next = () => changeImage(currentIndex === photos.length - 1 ? 0 : currentIndex + 1)
  const prev = () => changeImage(currentIndex === 0 ? photos.length - 1 : currentIndex - 1)

  const setImage = (index) => {
    if (index !== currentIndex) changeImage(index)
  }

  useEffect(() => {
    if (!photos.length) return
    const timer = setTimeout(next, 4000)
    return () => clearTimeout(timer)
  }, [currentIndex, photos.length])

  const currentBgColor = photos[currentIndex]?.bgcolor || products.bgcolors?.[currentIndex]
  const currentImage = photos[currentIndex]?.image || product.image

  return (
    <div className="flex flex-col items-center gap-3 w-full mb-4 xl:mb-0">

      <div
        className="relative w-full rounded-xl p-3"
        style={{ backgroundColor: currentBgColor }}
      >
        <div className="flex justify-center items-center h-72 xl:h-104 overflow-hidden relative">
          <img
            src={currentImage}
            alt="Produto"
            className={`w-full h-auto px-5 xl:px-8 transition-opacity duration-300 ${fade ? 'opacity-100' : 'opacity-0'}`}
          />
        </div>

        <button
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-y-1/2 pl-2 border-none bg-transparent cursor-pointer z-10"
          aria-label="Imagem anterior"
        >
          <ChevronLeft size={40} className="text-brand-tertiary" />
        </button>

        <button
          onClick={next}
          className="absolute right-0 top-1/2 -translate-y-1/2 pr-2 border-none bg-transparent cursor-pointer z-10"
          aria-label="Próxima imagem"
        >
          <ChevronRight size={40} className="text-brand-tertiary" />
        </button>
      </div>

      <div className="flex gap-2 xl:gap-3 w-full max-w-lg">
        {[...Array(5)].map((_, idx) => {
          const item = photos[idx]
          const isActive = idx === currentIndex
          const image = item?.image || product.image
          const bgcolor = item?.bgcolor || products.bgcolors?.[idx]

          return (
            <div
              key={idx}
              onClick={() => setImage(idx)}
              onKeyDown={(e) => e.key === 'Enter' && setImage(idx)}
              role="button"
              tabIndex={0}
              aria-label={`Selecionar imagem ${idx + 1}`}
              className={`flex flex-col flex-1 rounded-md cursor-pointer border-2 h-16 xl:h-24 justify-center items-center ${
                isActive ? 'border-brand-primary' : 'border-transparent'
              }`}
              style={{ backgroundColor: bgcolor }}
            >
              <img
                src={image}
                alt={`Miniatura ${idx + 1}`}
                className="w-full h-auto px-2 xl:px-3 rounded"
                loading="lazy"
              />
            </div>
          )
        })}
      </div>

    </div>
  )
}

export default Gallery
import { useState, useEffect, useRef } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import SortBy from './SortBy';

function FilterSidebar({ products, setSortOption, activeFilters, filterText, mobileFilters }) {
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const sidebarRef = useRef(null)

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768)
    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [visible])

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        setVisible(false)
      }
    }
    if (visible) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [visible])

  return (
    <>
      <div className="w-full">
        <div className="flex flex-col-reverse xl:flex-row items-center justify-center xl:justify-between mt-0 mb-4 xl:mb-5">
          <h2 className="w-full text-base xl:text-lg mb-0 mt-3 text-dark-gray-2">
            Resultados para {filterText} —{' '}
            <span className="font-medium">
              {products.length} produto{products.length !== 1 ? 's' : ''}
            </span>
          </h2>

          <div className="flex justify-between items-center w-full xl:w-auto px-2 py-1 bg-white border border-light-gray-2 rounded-lg gap-2">
            <span className="font-medium text-base w-48 xl:w-24">Ordenar por:</span>
            <SortBy onSort={setSortOption} />
            <button
              onClick={() => setVisible(true)}
              className="flex items-center gap-1 bg-brand-primary text-white text-sm font-semibold px-3 py-2 rounded border-none cursor-pointer xl:hidden"
            >
              <SlidersHorizontal size={16} />
              Filtros
            </button>
          </div>
        </div>

        {products?.length > 0 && (
          <div className="w-full">{activeFilters}</div>
        )}
      </div>

      {isMobile && (
        <>
          <div
            onClick={() => setVisible(false)}
            className={`fixed inset-0 bg-black z-40 transition-opacity duration-300 ${
              visible ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          />

          <div
            ref={sidebarRef}
            className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl flex flex-col transition-transform duration-300 ${
              visible ? 'translate-x-0' : '-translate-x-full'
            }`}
          >
            <div className="flex justify-end p-4">
              <button
                onClick={() => setVisible(false)}
                className="flex items-center justify-center text-dark-gray-3 hover:text-dark-gray bg-transparent border-none cursor-pointer p-1"
                aria-label="Fechar filtros"
              >
                <X size={22} />
              </button>
            </div>

            <div
              className="flex-1 overflow-y-auto px-4 pb-8"
              style={{ scrollbarWidth: 'none' }}
              onClick={() => setVisible(false)}
            >
              {mobileFilters}
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default FilterSidebar;
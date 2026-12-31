import { useState, useEffect } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';

function MobileFilters({ children }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : '';
    return () => { document.body.style.overflow = '' };
  }, [visible]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        onClick={() => setVisible(true)}
        className="flex h-15 items-center gap-2 rounded bg-brand-primary px-4 text-sm font-bold text-white cursor-pointer"
      >
        <SlidersHorizontal size={18} />
        Filtros
      </button>

      <div
        onClick={() => setVisible(false)}
        className={`fixed inset-0 z-50 bg-black transition-opacity duration-300 ${visible ? 'opacity-50' : 'pointer-events-none opacity-0'}`}
      />

      <div
        className={`fixed left-0 top-0 z-50 flex h-full w-77 max-w-[85vw] flex-col bg-white shadow-xl transition-all duration-300 ${visible ? 'translate-x-0' : 'invisible -translate-x-full'}`}
      >
        <div className="flex justify-end p-4">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="p-1 text-dark-gray-3 hover:text-dark-gray cursor-pointer"
            aria-label="Fechar filtros"
          >
            <X size={22} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 pb-8">{children}</div>
      </div>
    </div>
  );
}

export default MobileFilters;

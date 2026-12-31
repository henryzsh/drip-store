import { useState, useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import { useSearch } from '@/hooks/ui/useSearch';

function SearchBar() {
  const [visible, setVisible] = useState(false)
  const iconRef = useRef(null)
  const containerRef = useRef(null)

  const {
    query,
    isDropdownOpen,
    filteredSuggestions,
    handleSearch,
    handleKeyDown,
    handleChange,
    handleSelectSuggestion,
    close,
  } = useSearch()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target) &&
        iconRef.current &&
        !iconRef.current.contains(e.target)
      ) {
        setVisible(false)
        close()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <>
      <div
        ref={containerRef}
        className={`absolute left-0 top-full w-full bg-white px-4 py-3 z-40 shadow-md md:shadow-none
          md:static md:top-auto md:w-auto md:flex-1 md:px-0 md:py-0 md:bg-transparent md:z-auto
          ${visible ? 'block' : 'hidden'} md:block`}
      >
        <div className="relative w-full" onKeyDown={(e) => { if (e.key === 'Escape') close() }}>
          <div className="flex items-center w-full border border-light-gray-2 rounded-lg overflow-hidden bg-light-gray-3 focus-within:border-brand-primary">
            <input
              type="search"
              aria-label="Pesquisar produto"
              value={query}
              onChange={handleChange}
              onFocus={() => query && close()}
              onKeyDown={handleKeyDown}
              placeholder="Pesquisar produto..."
              autoComplete="off"
              className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-dark-gray-2 text-sm placeholder:text-light-gray min-w-0"
            />
            <button
              onClick={handleSearch}
              aria-label="Pesquisar"
              className="flex items-center justify-center w-12 h-10 text-light-gray hover:text-brand-primary bg-transparent border-none cursor-pointer transition-colors duration-200 shrink-0"
            >
              <Search size={20} />
            </button>
          </div>

          {isDropdownOpen && filteredSuggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-light-gray-2 rounded-lg shadow-lg max-h-48 overflow-auto z-50 list-none p-0 m-0">
              {filteredSuggestions.map((name) => (
                <li key={name}>
                  <button
                    type="button"
                    onClick={() => handleSelectSuggestion(name)}
                    className="w-full px-4 py-2 text-left text-sm text-dark-gray-2 hover:bg-light-gray-3 cursor-pointer transition-colors duration-150"
                  >
                    {name}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <button
        ref={iconRef}
        onClick={() => setVisible((prev) => !prev)}
        aria-label="Abrir pesquisa"
        aria-expanded={visible}
        className="flex items-center justify-center text-light-gray hover:text-brand-primary bg-transparent border-none cursor-pointer p-1 md:hidden"
      >
        <Search size={22} />
      </button>
    </>
  );
}

export default SearchBar;

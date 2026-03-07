import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';

function SearchBar({ filterOptions = [] }) {
  const [visible, setVisible] = useState(false)
  const [query, setQuery] = useState('')
  const [isDropdownOpen, setIsDropdownOpen] = useState(false)
  const navigate = useNavigate()

  const iconRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target) &&
        iconRef.current &&
        !iconRef.current.contains(e.target)
      ) {
        setVisible(false)
        setIsDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const normalizeText = (text) =>
    text.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim()

  const handleSearch = () => {
    const trimmedQuery = query.trim()
    if (!trimmedQuery) {
      navigate('/produtos')
      setIsDropdownOpen(false)
      return
    }
    navigate(`/produtos?filter=${encodeURIComponent(trimmedQuery)}`)
    setIsDropdownOpen(false)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleSearch()
  }

  const handleSelectSuggestion = (value) => {
    setQuery(value)
    navigate(`/produtos?filter=${encodeURIComponent(value)}`)
    setIsDropdownOpen(false)
  }

  const uniqueSuggestions = Array.from(new Set(filterOptions))

  const filteredSuggestions = uniqueSuggestions.filter((value) =>
    normalizeText(value).includes(normalizeText(query))
  )

  return (
    <>
      <div
        ref={containerRef}
        className={`absolute left-0 top-16 w-full bg-white px-4 py-3 z-40
          md:static md:top-auto md:w-auto md:flex-1 md:px-0 md:py-0 md:bg-transparent md:z-auto
          ${visible ? 'block' : 'hidden'} md:block`}
      >
        <div className="relative w-full">
          <div className="flex items-center w-full border border-light-gray-2 rounded-lg overflow-hidden bg-light-gray-3">

            <input
              type="search"
              value={query}
              onChange={(e) => {
                const value = e.target.value
                setQuery(value)
                setIsDropdownOpen(!!value)
                if (value === '') navigate('/produtos')
              }}
              onFocus={() => query && setIsDropdownOpen(true)}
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

          {isDropdownOpen && query && filteredSuggestions.length > 0 && (
            <ul className="absolute left-0 right-0 top-full mt-1 bg-white border border-light-gray-2 rounded-lg shadow-lg max-h-48 overflow-auto z-50 list-none p-0 m-0">
              {filteredSuggestions.map((name) => (
                <li
                  key={name}
                  onClick={() => handleSelectSuggestion(name)}
                  className="px-4 py-2 text-sm text-dark-gray-2 hover:bg-light-gray-3 cursor-pointer transition-colors duration-150"
                >
                  {name}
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
        className="flex items-center justify-center text-light-gray hover:text-brand-primary bg-transparent border-none cursor-pointer p-1 md:hidden"
      >
        <Search size={22} />
      </button>
    </>
  );
};

export default SearchBar
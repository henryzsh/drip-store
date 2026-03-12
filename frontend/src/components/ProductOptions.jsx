import { useState } from 'react'

function ProductOptions({ sizes = [], colors = [], type, shape = 'circle', radius = '50%', className = 'mb-2' }) {
  const [selectedSize, setSelectedSize] = useState(sizes.length > 0 ? sizes[2] || sizes[0] : null)
  const [selectedOption, setSelectedOption] = useState(colors.length > 0 ? colors[1] || colors[0] : null)

  const isColorType = type === 'color'
  const isTextType = type === 'text'

  return (
    <div className="flex flex-col gap-3">

      {sizes.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-base font-medium text-dark-gray-3 m-0 mb-1">Tamanho</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size, i) => {
              const isSelected = selectedSize === size
              return (
                <div
                  key={i}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedSize(size)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedSize(size)}
                  style={{ borderRadius: '15%' }}
                  className={`w-10 h-10 flex items-center justify-center cursor-pointer font-medium select-none transition-all duration-300 border-2 ${
                    isSelected
                      ? 'bg-brand-primary text-white border-brand-primary'
                      : 'bg-white text-light-gray border-light-gray'
                  }`}
                >
                  {size}
                </div>
              )
            })}
          </div>
        </div>
      )}

      {colors.length > 0 && (
        <div className={`flex flex-col gap-2 ${className}`}>
          <p className="text-base font-medium text-dark-gray-3 m-0 mb-1">Cor</p>
          <div className="flex flex-wrap items-center gap-2">
            {colors.map((option, i) => {
              const isSelected = selectedOption === option
              const borderRadius = shape === 'square' ? radius : '50%'

              return (
                <div
                  key={i}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedOption(option)}
                  onKeyDown={(e) => e.key === 'Enter' && setSelectedOption(option)}
                  style={{
                    borderRadius,
                    border: isSelected ? '2px solid #C92071' : '2px solid transparent',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    userSelect: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <div
                    style={{
                      width: '2.5rem',
                      height: '2.5rem',
                      backgroundColor: isColorType ? option : 'transparent',
                      borderRadius,
                      border: '2px solid white',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: isTextType ? 600 : undefined,
                      color: isTextType ? '#474747' : 'transparent',
                    }}
                  >
                    {isTextType ? option : ''}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

    </div>
  )
}

export default ProductOptions
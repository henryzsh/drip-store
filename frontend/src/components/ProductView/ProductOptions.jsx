import { useState } from 'react';

function ProductOptions({
  sizes = [],
  colors = [],
  selectedSize,
  selectedColor,
  onSizeChange,
  onColorChange,
}) {
  const [internalSize, setInternalSize] = useState(sizes[2] ?? sizes[0] ?? null)
  const [internalColor, setInternalColor] = useState(colors[1] ?? colors[0] ?? null)

  const activeSize = selectedSize ?? internalSize
  const activeColor = selectedColor ?? internalColor

  const handleSizeClick = (size) => {
    setInternalSize(size)
    onSizeChange?.(size)
  }

  const handleColorClick = (color) => {
    setInternalColor(color)
    onColorChange?.(color)
  }

  return (
    <div className="flex flex-col gap-3">

      {sizes.length > 0 && (
        <div className="flex flex-col gap-2">
          <p className="text-base font-medium text-dark-gray-3">Tamanho</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((size) => {
              const isSelected = activeSize === size
              return (
                <div
                  key={size}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleSizeClick(size)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSizeClick(size)}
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
        <div className="flex flex-col gap-2 mb-2">
          <p className="text-base font-medium text-dark-gray-3 m-0 mb-1">Cor</p>
          <div className="flex flex-wrap items-center gap-2">
            {colors.map((color) => {
              const isSelected = activeColor === color
              return (
                <div
                  key={color}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isSelected}
                  onClick={() => handleColorClick(color)}
                  onKeyDown={(e) => e.key === 'Enter' && handleColorClick(color)}
                  style={{
                    borderRadius: '50%',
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
                      backgroundColor: color,
                      borderRadius: '50%',
                      border: '2px solid white',
                    }}
                  />
                </div>
              )
            })}
          </div>
        </div>
      )}

    </div>
  );
}

export default ProductOptions;
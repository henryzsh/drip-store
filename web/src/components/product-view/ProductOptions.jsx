function ProductOptions({ title, options = [], shape = 'square', type = 'text', radius = '4px', value, onChange }) {
  if (!options.length) return null;

  return (
    <div>
      {title && <p className="mb-2 text-sm font-bold text-light-gray">{title}</p>}
      <div className="flex flex-wrap items-center gap-3">
        {options.map((option) => {
          const isSelected = option === value
          const isColor = type === 'color'
          const shapeClass = shape === 'circle' ? 'h-[31px] w-[31px] rounded-full' : 'h-11.5 min-w-11.5 px-2'
          const colorRing = isSelected ? 'ring-2 ring-brand-primary ring-offset-2' : 'ring-1 ring-light-gray-2'
          const textRing = isSelected ? 'ring-2 ring-inset ring-brand-primary' : 'ring-1 ring-inset ring-light-gray-2'

          return (
            <button
              key={option}
              type="button"
              aria-pressed={isSelected}
              aria-label={isColor ? `Cor ${option}` : undefined}
              onClick={() => onChange?.(option)}
              className={`flex cursor-pointer items-center justify-center bg-white transition-shadow ${shapeClass} ${isColor ? colorRing : textRing} ${shape === 'circle' ? 'text-sm' : 'text-2xl'} text-dark-gray-2`}
              style={{
                backgroundColor: isColor ? option : undefined,
                borderRadius: shape === 'square' ? radius : undefined,
              }}
            >
              {!isColor && option}
            </button>
          )
        })}
      </div>
    </div>
  );
}

export default ProductOptions;

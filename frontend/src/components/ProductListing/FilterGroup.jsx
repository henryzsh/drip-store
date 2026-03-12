const normalize = (text) =>
  text?.toString().toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '') || ''

function FilterGroup({ title, inputType, options, selectedValues = [], onChange }) {
  return (
    <div className="py-2">
      <h4 className="mt-0 mb-3 text-dark-gray-2 text-sm font-semibold">{title}</h4>

      {options.map((option) => {
        const isChecked = inputType === 'checkbox'
          ? selectedValues.includes(option.value)
          : normalize(selectedValues) === normalize(option.value)

        return (
          <label
            key={option.value}
            className="flex items-center gap-2 cursor-pointer mb-2 group"
          >
            <input
              type={inputType}
              id={option.value}
              name={title}
              value={option.value}
              checked={isChecked}
              onChange={() => onChange(option.value)}
              className="w-5 h-5 cursor-pointer accent-brand-primary"
            />
            <span className="text-sm text-dark-gray-2 group-hover:text-brand-primary transition-colors duration-200">
              {option.name}
            </span>
          </label>
        )
      })}
    </div>
  );
};

export default FilterGroup;
function FilterGroup({ title, inputType, options, selectedValues = [], onChange }) {
  return (
    <fieldset className="py-2">
      <legend className="mb-3 text-sm font-bold text-dark-gray-2">{title}</legend>

      {options.map(({ text, value = text }) => (
        <label key={value} className="group mb-2 flex cursor-pointer items-center gap-2">
          <input
            type={inputType}
            value={value}
            checked={selectedValues.includes(value)}
            onChange={() => onChange(value)}
            className="h-5.5 w-5.5 shrink-0 cursor-pointer accent-brand-primary"
          />
          <span className="text-sm text-dark-gray-2 transition-colors duration-200 group-hover:text-brand-primary">
            {text}
          </span>
        </label>
      ))}
    </fieldset>
  );
}

export default FilterGroup;

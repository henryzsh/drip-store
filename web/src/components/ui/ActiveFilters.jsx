import { X } from 'lucide-react';

function ActiveFilters({ items, updateFilter }) {
  if (!items.length) return null

  return (
    <div className="flex gap-2 mb-6 flex-wrap">
      {items.map(({ key, filterKey, label, value }) => (
        <div
          key={key}
          className="flex items-center text-xs xl:text-sm rounded px-2 py-1 bg-brand-primary text-white gap-1"
        >
          <span>{label}</span>
          <button
            type="button"
            onClick={() => updateFilter(filterKey, value)}
            className="text-white cursor-pointer border-none bg-transparent text-lg leading-none"
            aria-label={`Remover filtro ${label}`}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}

export default ActiveFilters;

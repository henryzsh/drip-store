import { ChevronDown } from 'lucide-react';

const options = [
  { name: 'Mais relevantes', code: 'relevantes' },
  { name: 'Menor preço', code: 'menor-preco' },
  { name: 'Maior preço', code: 'maior-preco' },
]

function SortBy({ value, onSort }) {
  return (
    <label className="block w-full">
      <span className="mb-2 block text-base font-bold text-dark-gray-2">Ordenar por</span>
      <span className="relative block">
        <select
          value={value}
          onChange={(e) => onSort(e.target.value)}
          className="h-15 w-full appearance-none rounded border border-dark-gray-2 bg-white pl-4 pr-12 text-base text-dark-gray-2 cursor-pointer"
        >
          {options.map(({ name, code }) => (
            <option key={code} value={code}>{name}</option>
          ))}
        </select>
        <ChevronDown
          size={20}
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-dark-gray-2"
        />
      </span>
    </label>
  );
}

export default SortBy;

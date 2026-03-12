import { useState } from 'react';

const options = [
  { name: 'Mais relevantes', code: 'relevantes' },
  { name: 'Menor preço',     code: 'menor-preco' },
  { name: 'Maior preço',     code: 'maior-preco' },
]

function SortBy({ onSort }) {
  const [selectedOption, setSelectedOption] = useState(options[0].code)

  const handleChange = (e) => {
    const value = e.target.value
    setSelectedOption(value)
    onSort(value)
  }

  return (
    <select
      value={selectedOption}
      onChange={handleChange}
      className="w-full xl:w-44 border-none bg-transparent text-dark-gray-2 text-sm cursor-pointer outline-none py-1"
    >
      {options.map(({ name, code }) => (
        <option key={code} value={code}>
          {name}
        </option>
      ))}
    </select>
  );
};

export default SortBy;
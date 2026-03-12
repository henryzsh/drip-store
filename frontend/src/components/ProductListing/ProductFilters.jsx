import FilterGroup from './FilterGroup';
import { productFilters } from '../../data/productsData';

const filterConfig = [
  { key: 'brand',     filterKey: 'brand',     title: 'Marca',     inputType: 'checkbox' },
  { key: 'category',  filterKey: 'categorys',  title: 'Categoria', inputType: 'checkbox' },
  { key: 'gender',    filterKey: 'gender',    title: 'Gênero',    inputType: 'checkbox' },
  { key: 'condition', filterKey: 'condition', title: 'Condição',  inputType: 'radio'    },
]

function ProductFilters({ filters = {}, updateFilter }) {
  return (
    <>
      <h3 className="my-3 md:mt-0 text-dark-gray-2 font-semibold">Filtrar por</h3>
      <hr className="mt-0 mb-3 border-light-gray-2" />

      {filterConfig.map(({ key, filterKey, title, inputType }) => {
        const options = productFilters[key]
        const selectedValues = inputType === 'radio'
          ? filters[filterKey] ? [filters[filterKey]] : []
          : filters[filterKey] || []

        return (
          <FilterGroup
            key={key}
            title={title}
            inputType={inputType}
            options={options}
            selectedValues={selectedValues}
            onChange={(val) => updateFilter(filterKey, val)}
          />
        )
      })}
    </>
  );
};

export default ProductFilters;
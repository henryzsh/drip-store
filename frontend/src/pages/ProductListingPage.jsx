import Section from '../components/Section';
import ProductListing from '../components/ProductListing/index';
import ProductFilters from '../components/ProductListing/ProductFilters';
import FilterSidebar from '../components/ProductListing/FilterSideBar';
import Layout from '../components/Layout';
import { useProductFilters } from '../hooks/useProductFilters'

const ProductListingPage = () => {
    const {
        filters,
        filteredProducts,
        setSortOption,
        updateFilter,
        buildFilterText,
        renderActiveFilters
    } = useProductFilters()

    return (
        <Layout>
            <Section>
                {/* Cabeçalho fora do flex-row */}
                <FilterSidebar
                    setSortOption={setSortOption}
                    products={filteredProducts}
                    filterText={buildFilterText()}
                    activeFilters={renderActiveFilters()}
                    mobileFilters={<ProductFilters filters={filters} updateFilter={updateFilter} />}
                >
                </FilterSidebar>

                {/* Conteúdo — sidebar + produtos lado a lado */}
                <div className="flex flex-col md:flex-row gap-6 mt-4">
                    <div className="w-64 shrink-0 hidden md:block bg-white p-3">
                        <ProductFilters filters={filters} updateFilter={updateFilter} />
                    </div>

                    <div className="flex-1">
                        {filteredProducts?.length > 0 ? (
                            <ProductListing data={filteredProducts} />
                        ) : (
                            <div className="flex items-center gap-3 p-4 bg-indigo-50 border-l-4 border-indigo-600! rounded text-indigo-600 font-semibold">
                                <Info size={22} />
                                <span>Produto não encontrado.</span>
                            </div>
                        )}
                    </div>
                </div>
            </Section>
        </Layout>
    )
}

export default ProductListingPage;
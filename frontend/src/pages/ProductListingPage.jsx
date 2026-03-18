import Layout from '../components/Layout';
import Section from '../components/Section';
import ProductListing from '../components/ProductListing/index';
import ProductFilters from '../components/ProductFilters';
import FilterSidebar from '../components/FilterSideBar';
import ActiveFilters from '../components/ActiveFilters';
import { useProductFilters } from '../hooks/useProductFilters'
import { Info } from 'lucide-react';

function ProductListingPage() {
    const {
        filters,
        filteredProducts,
        setSortOption,
        updateFilter,
        buildFilterText,
        activeFilterItems
    } = useProductFilters()

    return (
        <Layout>
            <Section>
                <FilterSidebar
                    setSortOption={setSortOption}
                    products={filteredProducts}
                    filterText={buildFilterText}
                    activeFilters={<ActiveFilters items={activeFilterItems} updateFilter={updateFilter} />}
                    mobileFilters={<ProductFilters filters={filters} updateFilter={updateFilter} />}
                />

                <div className="flex flex-col md:flex-row gap-6 mt-4">
                    <div className="w-64 shrink-0 hidden md:block bg-white p-3">
                        <ProductFilters filters={filters} updateFilter={updateFilter} />
                    </div>

                    <div className="flex-1">
                        {filteredProducts.length > 0 ? (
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
    );
}

export default ProductListingPage;
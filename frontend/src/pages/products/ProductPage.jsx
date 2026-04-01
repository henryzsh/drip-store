import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import ProductListing from '@/components/product-listing/ProductListing';
import ProductFilters from '@/components/product-filters/ProductFilters';
import FilterSidebar from '@/components/ui/FilterSideBar';
import ActiveFilters from '@/components/ui/ActiveFilters';
import { useProductFilters } from '@/hooks/ui/useProductFilters'
import { Info } from 'lucide-react';

function ProductPage() {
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

export default ProductPage;
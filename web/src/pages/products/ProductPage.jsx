import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import Notice from '@/components/ui/Notice';
import SortBy from '@/components/ui/SortBy';
import ActiveFilters from '@/components/ui/ActiveFilters';
import ProductListing from '@/components/product-listing/ProductListing';
import ProductFilters from '@/components/product-filters/ProductFilters';
import MobileFilters from '@/components/product-filters/MobileFilters';
import { useProductFilters } from '@/hooks/ui/useProductFilters'

function ProductPage() {
    const {
        filters,
        filteredProducts,
        isPending,
        isError,
        sortOption,
        setSortOption,
        updateFilter,
        buildFilterText,
        activeFilterItems
    } = useProductFilters()

    const total = filteredProducts.length

    return (
        <Layout>
            <Section>
                <div className="flex flex-col gap-6 lg:flex-row">
                    <aside className="flex w-full shrink-0 flex-col gap-4 lg:w-77">
                        <div className="flex items-end gap-3">
                            <SortBy value={sortOption} onSort={setSortOption} />
                            <MobileFilters>
                                <ProductFilters filters={filters} updateFilter={updateFilter} />
                            </MobileFilters>
                        </div>
                        <div className="hidden rounded bg-white p-7.5 lg:block">
                            <ProductFilters filters={filters} updateFilter={updateFilter} />
                        </div>
                    </aside>

                    <div className="min-w-0 flex-1">
                        <div className="mb-6 lg:min-h-23">
                            <h2 className="text-base text-dark-gray-2">
                                Resultados para {buildFilterText} —{' '}
                                <span className="font-bold">
                                    {total} produto{total !== 1 ? 's' : ''}
                                </span>
                            </h2>
                            <ActiveFilters items={activeFilterItems} updateFilter={updateFilter} />
                        </div>

                        {total > 0 ? (
                            <ProductListing products={filteredProducts} columns={3} />
                        ) : (
                            <Notice>
                                {isPending && 'Carregando produtos…'}
                                {isError && 'Não foi possível carregar os produtos. Tente de novo em instantes.'}
                                {!isPending && !isError && 'Produto não encontrado.'}
                            </Notice>
                        )}
                    </div>
                </div>
            </Section>
        </Layout>
    );
}

export default ProductPage;

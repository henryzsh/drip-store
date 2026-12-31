import { Link } from 'react-router-dom';
import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import CategoryListing from '@/components/category-listing/CategoryListing';
import { categoriesData } from '@/data/homeData';
import { productFilters } from '@/data/productsData';
import { useProducts } from '@/hooks/shop/useProducts';

function CategoriesPage() {
    const { products, isPending, isError } = useProducts();

    const countProducts = (category) => {
        const total = products.filter(({ categories }) => categories.some(({ value }) => value === category)).length;
        return `${total} produto${total !== 1 ? 's' : ''}`;
    };

    return (
        <Layout>
            <Section as="h1" title="Categorias" titleAlign="center">
                <CategoryListing data={categoriesData} />
            </Section>
            <Section title="Todas as categorias">
                <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {productFilters.category.map(({ text, value }) => (
                        <li key={value}>
                            <Link
                                to={`/produtos/${value}`}
                                className="flex items-center justify-between rounded bg-white p-5 text-dark-gray-2 transition-colors hover:text-brand-primary"
                            >
                                <span className="font-bold">{text}</span>
                                <span className="text-sm text-light-gray">{!isPending && !isError && countProducts(value)}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </Section>
        </Layout>
    );
}

export default CategoriesPage;

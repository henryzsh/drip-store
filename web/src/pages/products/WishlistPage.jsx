import Layout from '@/components/layouts/Layout';
import Section from '@/components/ui/Section';
import Notice from '@/components/ui/Notice';
import ProductListing from '@/components/product-listing/ProductListing';
import { useWishlist } from '@/context/WishlistContext';
import { useProducts } from '@/hooks/shop/useProducts';

function WishlistPage() {
    const { ids } = useWishlist();
    const { products, isPending } = useProducts();
    const saved = products.filter(({ id }) => ids.includes(id));

    return (
        <Layout>
            <Section title="Wishlist">
                {saved.length > 0 ? (
                    <ProductListing products={saved} />
                ) : (
                    <Notice>
                        {isPending ? 'Carregando produtos…' : 'Toque no coração de um produto para guardar ele aqui.'}
                    </Notice>
                )}
            </Section>
        </Layout>
    );
}

export default WishlistPage;

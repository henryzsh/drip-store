import HomePage from "@/pages/common/HomePage";
import ProductPage from "@/pages/products/ProductPage";
import ProductViewPage from "@/pages/products/ProductViewPage";
import CategoriesPage from "@/pages/products/CategoriesPage";
import WishlistPage from "@/pages/products/WishlistPage";
import RequireAuth from "@/components/auth/RequireAuth";
import ShoppingCartPage from "@/pages/checkout/ShoppingCartPage";
import CheckoutPage from "@/pages/checkout/CheckoutPage";
import PurchaseSuccessPage from "@/pages/checkout/PurchaseSuccessPage";

const shopRoutes = [
    { path: "/", element: <HomePage/> },
    { path: "/produtos", element: <ProductPage/> },
    { path: "/produtos/:category", element: <ProductPage/> },
    { path: "/produto/:id", element: <ProductViewPage/> },
    { path: "/categorias", element: <CategoriesPage/> },
    { path: "/wishlist", element: <WishlistPage/> },
    { path: "/carrinho", element: <ShoppingCartPage/> },
    { path: "/finalizar-compra", element: <RequireAuth><CheckoutPage/></RequireAuth> },
    { path: "/compra-realizada/:id", element: <RequireAuth><PurchaseSuccessPage/></RequireAuth> },
];

export default shopRoutes;
import HomePage from "@/pages/common/HomePage";
import ProductPage from "@/pages/products/ProductPage";
import ProductViewPage from "@/pages/products/ProductViewPage";
import ShoppingCartPage from "@/pages/checkout/ShoppingCartPage";
import CheckoutPage from "@/pages/checkout/CheckoutPage";
import PurchaseSuccessPage from "@/pages/checkout/PurchaseSuccessPage";

const shopRoutes = [
    { path: "/", element: <HomePage/> },
    { path: "/produtos", element: <ProductPage/> },
    { path: "/produtos/:category", element: <ProductPage/> },
    { path: "/produto/:id", element: <ProductViewPage/> },
    { path: "/carrinho", element: <ShoppingCartPage/> },
    { path: "/finalizar-compra", element: <CheckoutPage/> },
    { path: "/compra-realizada", element: <PurchaseSuccessPage/> },
];

export default shopRoutes;
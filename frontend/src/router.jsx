import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import ProductListingPage from "./pages/ProductListingPage"
import ProductViewPage from "./pages/ProductViewPage"
import NotFoundPage from "./pages/NotFoundPage";

function Router() {
    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/produtos" element={<ProductListingPage />} />
            <Route path="/produtos/:category" element={<ProductListingPage />} />
            <Route path="/produto/:id" element={<ProductViewPage />} />
            <Route element={<NotFoundPage />} path="*" />
        </Routes>
    );
};

export default Router;
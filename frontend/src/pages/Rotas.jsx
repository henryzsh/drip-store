import { Route, Routes } from "react-router-dom";
import HomePage from "./HomePage";
import ProductListingPage from "./ProductListingPage"
import ProductViewPage from "./ProductViewPage"
import NotFoundPage from "./NotFoundPage/NotFoundPage";


export default function Rotas() {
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
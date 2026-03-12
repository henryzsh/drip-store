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
            <Route element={<ProductViewPage />} path="/ProductViewPage" />
            <Route element={<NotFoundPage />} path="*" />
        </Routes>
    );
};
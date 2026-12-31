import { lazy, Suspense } from "react";
import ProfileLayout from "@/components/layouts/ProfileLayout";
import RequireAuth from "@/components/auth/RequireAuth";
import InformationPage from "@/pages/profile/InformationPage";
import OrdersPage from "@/pages/profile/OrdersPage";

// só esta página usa o desenho do cartão, que pesa mais que o resto do CSS
const PaymentMethodsPage = lazy(() => import("@/pages/profile/PaymentMethodsPage"));

const profileRoutes = [
    {
        path: '/meu-perfil',
        element: <RequireAuth><ProfileLayout /></RequireAuth>,
        children: [
            { index: true, element: <OrdersPage /> }, 
            { path: 'minhas-informacoes', element: <InformationPage /> },
            { path: 'metodos-de-pagamentos', element: <Suspense><PaymentMethodsPage /></Suspense> },
        ]
    }
];

export default profileRoutes;

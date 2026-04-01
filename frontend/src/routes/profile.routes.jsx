import ProfileLayout from "@/components/layouts/ProfileLayout";
import InformationPage from "@/pages/profile/InformationPage";
import PaymentMethodsPage from "@/pages/profile/PaymentMethodsPage";
import OrdersPage from "@/pages/profile/OrdersPage";

const profileRoutes = [
    {
        path: '/meu-perfil',
        element: <ProfileLayout />,
        children: [
            { index: true, element: <OrdersPage /> }, 
            { path: 'minhas-informacoes', element: <InformationPage /> },
            { path: 'metodos-de-pagamentos', element: <PaymentMethodsPage /> },
        ]
    }
];

export default profileRoutes;
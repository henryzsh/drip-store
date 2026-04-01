import LoginPage from "@/pages/auth/LoginPage";
import RegisterPage from "@/pages/auth/RegisterPage";
import RegisterCompletePage from "@/pages/auth/RegisterCompletePage";

const authRoutes = [
    { path: "/entrar", element: <LoginPage /> },
    { path: "/cadastrar", element: <RegisterPage /> },
    { path: "/cadastro-completo", element: <RegisterCompletePage /> }
];

export default authRoutes;
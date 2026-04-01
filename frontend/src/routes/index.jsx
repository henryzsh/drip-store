import { useRoutes } from 'react-router-dom';
import authRoutes from './auth.routes';
import shopRoutes from './shop.routes';
import profileRoutes from './profile.routes';
import NotFoundPage from '../pages/common/NotFoundPage';
import UnderConstructionPage from '@/pages/common/UnderConstructionPage';

function Router() {
    const routes = [
        ...authRoutes, 
        ...shopRoutes, 
        ...profileRoutes,
        { path: "*", element: <NotFoundPage /> },
        { path: "/categorias", element: <UnderConstructionPage /> }
    ];
    return useRoutes(routes);
}

export default Router;
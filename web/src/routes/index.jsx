import { useRoutes } from 'react-router-dom';
import authRoutes from './auth.routes';
import infoRoutes from './info.routes';
import shopRoutes from './shop.routes';
import profileRoutes from './profile.routes';
import NotFoundPage from '../pages/common/NotFoundPage';

function Router() {
    const routes = [
        ...authRoutes,
        ...shopRoutes,
        ...profileRoutes,
        ...infoRoutes,
        { path: "*", element: <NotFoundPage /> },
    ];
    return useRoutes(routes);
}

export default Router;

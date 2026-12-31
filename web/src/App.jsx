import './index.css';
import Router from '@/routes/index.jsx';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from '@/context/CartContext.jsx';
import { AuthProvider } from '@/context/AuthContext.jsx';
import { WishlistProvider } from '@/context/WishlistContext.jsx';
import ScrollToTop from '@/components/ui/ScrollToTop';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const queryClient = new QueryClient ();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Router />
            </BrowserRouter>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;

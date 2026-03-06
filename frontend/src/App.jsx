import './index.css';
import Rotas from './pages/Rotas.jsx';
import { BrowserRouter } from 'react-router-dom';
import { CartProvider } from './context/CartContext.jsx';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Rotas />
      </BrowserRouter>
    </CartProvider>
  );
};

export default App;

import { Check, X } from 'lucide-react';

function CartToast({ productName, onClose, onNavigate }) {
  return (
    <div className="fixed bottom-6 right-6 z-50 bg-white shadow-xl rounded-lg p-4 w-80 border border-light-gray-2 flex flex-col gap-3">
      <div className="flex justify-between items-start">
        <span className="flex items-center gap-1 text-success font-bold text-sm"><Check size={16} /> Produto adicionado!</span>
        <button onClick={onClose} aria-label="Fechar" className="bg-transparent border-none cursor-pointer text-light-gray hover:text-dark-gray">
          <X size={16} />
        </button>
      </div>
      <p className="text-sm text-dark-gray-2 m-0">
        <span className="font-bold">{productName}</span> foi adicionado ao carrinho.
      </p>
      <button
        onClick={onNavigate}
        className="w-full py-2 bg-brand-primary text-white text-sm font-bold rounded border-none cursor-pointer hover:bg-brand-tertiary transition-colors duration-300"
      >
        Ver Carrinho
      </button>
    </div>
  );
}

export default CartToast;
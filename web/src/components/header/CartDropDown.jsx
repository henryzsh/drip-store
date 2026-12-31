import { useRef, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, X } from 'lucide-react';
import { useCart } from '@context/CartContext';
import { formatBRL, getActivePrice } from '@/utils/money';
import { getItemKey } from '@/utils/cart';

function CartDropDown() {
  const navigate = useNavigate()
  const iconRef = useRef(null)
  const dropdownRef = useRef(null)
  const [visible, setVisible] = useState(false)

  const { cartItems, removeFromCart, clearCart, total, totalQty } = useCart()

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target) &&
        iconRef.current &&
        !iconRef.current.contains(e.target)
      ) {
        setVisible(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div className="relative">
      <button
        ref={iconRef}
        onClick={() => setVisible((prev) => !prev)}
        aria-label="Carrinho"
        aria-expanded={visible}
        className="relative flex items-center justify-center text-brand-primary cursor-pointer bg-transparent border-none p-1"
      >
        <ShoppingCart size={24} />
        {totalQty > 0 && (
          <span className="absolute -top-1 -right-1 bg-brand-primary text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
            {totalQty}
          </span>
        )}
      </button>

      <div
        ref={dropdownRef}
        inert={visible ? undefined : ''}
        className={`absolute right-0 bg-white shadow-lg rounded-md z-50 w-[90vw] md:w-80 transition-opacity duration-300 ${
          visible ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ top: '2.5rem' }}
      >
        <div className="p-4">
          <h3 className="text-lg font-semibold text-dark-gray mt-0 mb-2">Meu Carrinho</h3>
          <hr className="border-light-gray-2 mb-3" />

          {cartItems.length === 0 && (
            <p className="text-dark-gray-3 text-sm">Carrinho vazio</p>
          )}

          {cartItems.map((item) => {
            const { id, name, category, price, priceDiscount, qty = 1, image, selectedSize, selectedColor } = item
            const itemKey = getItemKey(item)
            const activePrice = getActivePrice(price, priceDiscount)
            const hasPromo = parseFloat(priceDiscount) === activePrice

            return (
              <div
                key={itemKey}
                className="flex gap-2 mb-2 pb-2 border-b border-light-gray-2 cursor-pointer"
                onClick={() => navigate(`/produto/${id}`)}
              >
                <figure className="flex items-center justify-center w-16 h-16 bg-indigo-100 m-0 rounded overflow-hidden shrink-0">
                  <img
                    src={image}
                    alt={name}
                    className="w-12 object-contain"
                    style={{ transform: 'rotate(-20deg)' }}
                  />
                </figure>

                <div className="flex-1 overflow-hidden">
                  <p className="text-xs text-dark-gray-3 font-bold m-0">{category?.name}</p>
                  <Link to={`/produto/${id}`} className="block text-sm text-dark-gray mb-1 truncate">{name}</Link>
                  {(selectedSize || selectedColor) && (
                    <p className="flex items-center gap-2 text-xs text-dark-gray-3 mt-0 mb-1">
                      {selectedSize && <span>Tam. {selectedSize}</span>}
                      {selectedColor && (
                        <span className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedColor }} />
                      )}
                    </p>
                  )}
                  <p className="flex items-center gap-2 m-0 text-xs font-bold text-brand-primary">
                    {hasPromo ? (
                      <>
                        <span className="line-through font-semibold text-light-gray">
                          {formatBRL(parseFloat(price))}
                        </span>
                        <span>{formatBRL(activePrice)}</span>
                      </>
                    ) : (
                      <span>{formatBRL(activePrice)}</span>
                    )}
                    {qty > 1 && (
                      <span className="ml-auto text-brand-primary font-semibold">{`(x${qty})`}</span>
                    )}
                  </p>
                </div>

                <button
                  onClick={(e) => { e.stopPropagation(); removeFromCart(itemKey) }}
                  className="flex items-center text-red-500 hover:text-red-700 bg-transparent border-none cursor-pointer p-0 shrink-0"
                  aria-label="Remover item"
                >
                  <X size={14} />
                </button>
              </div>
            )
          })}

          <div className="mt-3">
            <hr className="border-light-gray-2 mb-2" />
            <div className="flex justify-between items-center mb-2">
              <span className="font-medium text-dark-gray text-sm">Valor total:</span>
              <span className="text-brand-primary font-bold">{formatBRL(total)}</span>
            </div>
            <hr className="border-light-gray-2 mb-3" />
            <div className="flex justify-between items-center">
              <button
                onClick={clearCart}
                className="text-dark-gray font-bold underline bg-transparent border-none cursor-pointer p-0 text-sm hover:text-brand-primary transition-colors duration-200"
              >
                Esvaziar
              </button>
              <button
                onClick={() => navigate('/carrinho')}
                className="bg-brand-primary hover:bg-brand-tertiary text-white text-sm font-semibold px-4 py-2 rounded border-none cursor-pointer transition-colors duration-200"
              >
                Ver Carrinho
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CartDropDown;

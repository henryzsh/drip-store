import { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ShoppingCart, Star, X } from 'lucide-react'
import ProductOptions from './ProductOptions'
import { CartContext } from '../context/CartContext'

const formatPriceParts = (value) => {
  const formatted = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value)

  const match = formatted.match(/^(\D+)\s?(\d+)(,\d{2})$/)
  return {
    symbol: match?.[1] || '',
    integer: match?.[2] || '',
    cents: match?.[3] || '',
  }
}

function BuyBox({ product, products }) {
  const navigate = useNavigate()
  const { addToCart } = useContext(CartContext)
  const [toast, setToast] = useState(false)

  const original = formatPriceParts(product.price)
  const discount = product.price2 ? formatPriceParts(product.price2) : null

  const sizes = product.sizes?.length ? product.sizes : products.sizes ?? []
  const colors = product.colors?.length ? product.colors : products.colors ?? []

  const handleBuy = () => {
    addToCart(product)
    setToast(true)
    setTimeout(() => setToast(false), 4000)
  }

  return (
    <div className="relative p-0 xl:pl-3 w-full flex flex-col gap-3">

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 bg-white shadow-xl rounded-lg p-4 w-80 border border-light-gray-2 flex flex-col gap-3">
          <div className="flex justify-between items-start">
            <span className="text-success font-bold text-sm">✓ Produto adicionado!</span>
            <button onClick={() => setToast(false)} className="bg-transparent border-none cursor-pointer text-light-gray hover:text-dark-gray">
              <X size={16} />
            </button>
          </div>
          <p className="text-sm text-dark-gray-2 m-0">
            <span className="font-bold">{product.name}</span> foi adicionado ao carrinho.
          </p>
          <button
            onClick={() => navigate('/carrinho')}
            className="w-full py-2 bg-brand-primary text-white text-sm font-bold rounded border-none cursor-pointer hover:bg-brand-tertiary transition-colors duration-300"
          >
            Ver Carrinho
          </button>
        </div>
      )}

      <h1 className="text-4xl font-bold m-0 leading-tight truncate w-full">
        {product.name}
      </h1>

      <div className="text-sm text-light-gray">
        {product.category.name} | {product.brand.name} |{' '}
        <span className="font-medium">REF:</span> {product.code || '38416711'}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex gap-1">
          {Array.from({ length: 5 }, (_, i) => (
            <Star
              key={i}
              size={16}
              className={i < Math.floor(product.rating || 4.7) ? 'text-warning fill-warning' : 'text-warning'}
            />
          ))}
        </div>
        <div
          className="flex items-center bg-warning text-white text-sm font-bold gap-1"
          style={{ padding: '.3rem .7rem', borderRadius: '.3rem' }}
        >
          {product.rating || 4.7}
          <Star size={12} className="fill-white text-white" />
        </div>
        <span className="text-sm text-light-gray">({product.reviews || 90} avaliações)</span>
      </div>

      {/* Preço */}
      <div className="flex items-baseline text-sm font-bold">
        {discount ? (
          <>
            <span className="ml-1 font-semibold text-dark-gray-2">{discount.symbol}</span>
            <span className="text-4xl">{discount.integer}</span>
            <span>{discount.cents}</span>
            <span className="ml-2 text-light-gray line-through">
              {original.integer}{original.cents}
            </span>
          </>
        ) : (
          <>
            <span className="text-sm">{original.symbol}</span>
            <span className="text-3xl">{original.integer}</span>
            <span className="text-sm">{original.cents}</span>
          </>
        )}
      </div>

      <div className="text-base">
        <p className="font-semibold text-dark-gray-3 m-0 mb-2">Descrição do produto</p>
        <p className="font-normal text-dark-gray-2 m-0">{product.description}</p>
      </div>

      <ProductOptions sizes={sizes} shape="square" radius="8px" type="text" />
      <ProductOptions colors={colors} shape="circle" type="color" className="mb-3" />

      <button
        onClick={handleBuy}
        className="w-full flex items-center justify-center gap-2 bg-warning hover:bg-yellow-400 text-white font-bold text-base py-3 rounded border-none cursor-pointer transition-colors duration-300"
      >
        <ShoppingCart size={20} />
        COMPRAR
      </button>

    </div>
  )
}

export default BuyBox
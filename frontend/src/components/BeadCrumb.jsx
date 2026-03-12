import { Link } from 'react-router-dom'

function BreadCrumb({ product }) {
  if (!product) return null

  const { category, brand, name } = product

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <div className="flex flex-wrap items-center gap-1 text-lg xl:text-base text-dark-gray-2 font-bold leading-none">

        <Link to="/" className="hover:text-brand-primary hover:underline">
          Home
        </Link>
        <span>/</span>

        <Link to="/produtos" className="hover:text-brand-primary hover:underline">
          Produtos
        </Link>

        {category?.value && (
          <>
            <span>/</span>
            <Link to={`/produtos/${category.value}`} className="hover:text-brand-primary hover:underline">
              {category.name}
            </Link>
          </>
        )}

        {brand?.value && (
          <>
            <span>/</span>
            <Link to={`/produtos?brand=${brand.value}`} className="hover:text-brand-primary hover:underline">
              {brand.name}
            </Link>
          </>
        )}

        <span>/</span>
        <span aria-current="page" className="text-dark-gray-3 font-normal">
          {name}
        </span>

      </div>
    </nav>
  )
}

export default BreadCrumb
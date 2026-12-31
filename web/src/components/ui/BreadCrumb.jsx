import { Link } from 'react-router-dom';


const BreadCrumbItem = ({ to, name }) => (
  <>
    <span>/</span>
    <Link to={to} className="hover:text-brand-primary hover:underline">{name}</Link>
  </>
)

function BreadCrumb({ product }) {
  if (!product) return null

  const { category, brand, name } = product
  const linkClass = "hover:text-brand-primary hover:underline"

  return (
    <nav aria-label="Breadcrumb" className="mb-6">
      <div className="flex flex-wrap items-center gap-1 text-lg xl:text-base text-dark-gray-2 font-bold leading-none">

        <Link to="/" className="hover:text-brand-primary hover:underline">
          Home
        </Link>
        <span>/</span>

        <Link to="/produtos" className="hover:text-brand-primary hover:underline">
          Produtos
        </Link>

        {category?.value && <BreadCrumbItem to={`/produtos/${category.value}`} name={category.name} />}
        {brand?.value && <BreadCrumbItem to={`/produtos?brand=${brand.value}`} name={brand.name} />}

        <span>/</span>
        <span aria-current="page" className="text-dark-gray-3 font-normal">
          {name}
        </span>

      </div>
    </nav>
  );
}

export default BreadCrumb;
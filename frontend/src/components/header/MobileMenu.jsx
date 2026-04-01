import { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu } from 'lucide-react';
import AuthButtons from "./AuthButtons";
import { menuHeader } from '@/data/siteData';

function MobileMenu() {
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false)

  const isProfileRoute = pathname.startsWith("/meu-perfil");
  const userName = "Javier";
  const open = () => setVisible(true)
  const close = () => setVisible(false)

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [visible])

  return (
    <>
      <button
        onClick={open}
        aria-label="Abrir menu"
        className="flex items-center justify-center text-dark-gray bg-transparent border-none cursor-pointer p-1 md:hidden"
      >
        <Menu size={28} />
      </button>

      <div
        onClick={close}
        className={`fixed inset-0 z-40 transition-opacity duration-300 md:hidden ${visible ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      />

      <div
        className={`fixed top-25 bottom-0 left-0 w-72 bg-white z-50 shadow-xl flex flex-col transition-transform duration-300 md:hidden ${visible ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col flex-1 px-6 pt-6 overflow-y-auto">
          {isProfileRoute && (
            <div className="mb-6">
              <h3 className="text-base font-semibold text-dark-gray">
                Olá, {userName}
              </h3>

              <div className="mt-4 flex flex-col gap-3">
                <Link
                  to="/meu-perfil/minhas-informacoes"
                  onClick={close}
                  className="text-sm font-medium text-dark-gray-2 no-underline transition-colors hover:text-brand-primary"
                >
                  Minhas informações
                </Link>

                <Link
                  to="/meu-perfil/metodos-de-pagamentos"
                  onClick={close}
                  className="text-sm font-medium text-dark-gray-2 no-underline transition-colors hover:text-brand-primary"
                >
                  Métodos de pagamentos
                </Link>
              </div>

              <div className="mt-6 border-t border-light-gray-2 pt-6">
                <h2 className="text-lg font-semibold text-dark-gray">Páginas</h2>
              </div>
            </div>
          )}

          {!isProfileRoute && (
            <h2 className="mb-6 text-lg font-semibold text-dark-gray">Páginas</h2>
          )}

          <ul className="flex list-none flex-col items-start gap-4">
            {menuHeader.map((item) => (
              <li key={item.link}>
                <NavLink
                  to={item.link}
                  onClick={close}
                  className={({ isActive }) =>
                    `block border-b-2 text-sm font-semibold transition-colors duration-200 no-underline ${isActive
                      ? 'border-brand-primary text-brand-primary'
                      : 'border-transparent text-dark-gray-2 hover:text-brand-primary'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-6 py-6">
          <hr className='border-t  border-light-gray-2 mb-4 w-full' />
          <AuthButtons onClose={close} />
        </div>
      </div>
    </>
  );
}

export default MobileMenu;
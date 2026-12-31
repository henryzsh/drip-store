import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import AuthButtons from "./AuthButtons";
import { menuHeader } from '@/data/siteData';
import { useAuth } from '@/context/AuthContext';
import { getFirstName } from '@/utils/text';

function MobileMenu() {
  const { user, logout } = useAuth();
  const [visible, setVisible] = useState(false)

  const close = () => setVisible(false)

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [visible])

  return (
    <>
      <button
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? 'Fechar menu' : 'Abrir menu'}
        aria-expanded={visible}
        className="flex items-center justify-center text-dark-gray bg-transparent border-none cursor-pointer p-1 md:hidden"
      >
        {visible ? <X size={28} /> : <Menu size={28} />}
      </button>

      <div
        onClick={close}
        className={`fixed inset-x-0 top-25 bottom-0 z-40 bg-black transition-opacity duration-300 md:hidden ${visible ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
      />

      <div
        inert={visible ? undefined : ''}
        className={`fixed top-25 bottom-0 left-0 w-72 bg-white z-50 flex flex-col transition-transform duration-300 md:hidden ${visible ? 'translate-x-0 shadow-xl' : '-translate-x-full'
          }`}
      >
        <div className="flex flex-col flex-1 px-6 pt-6 overflow-y-auto">
          {user && (
            <div className="mb-6">
              <h3 className="text-base font-semibold text-dark-gray">
                Olá, {getFirstName(user.nome)}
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

          {!user && (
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
          {user ? (
            <button
              type="button"
              onClick={() => { logout(); close(); }}
              className="h-10 w-full cursor-pointer rounded border border-brand-primary text-sm font-bold text-brand-primary transition-colors hover:border-brand-tertiary hover:text-brand-tertiary"
            >
              Sair
            </button>
          ) : (
            <AuthButtons onClose={close} />
          )}
        </div>
      </div>
    </>
  );
}

export default MobileMenu;
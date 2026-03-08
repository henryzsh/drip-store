import { useState, useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react'
import AuthButtons from "./AuthButtons";
import { menuHeader } from '../../data/siteData';

function MobileMenu() {
  const [visible, setVisible] = useState(false)
  const sidebarRef = useRef(null)

  const open = () => setVisible(true)
  const close = () => setVisible(false)

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (sidebarRef.current && !sidebarRef.current.contains(e.target)) {
        close()
      }
    }
    if (visible) document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [visible])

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
        className={`fixed inset-0 bg-black z-40 transition-opacity duration-300 md:hidden ${
          visible ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <div
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 shadow-xl flex flex-col justify-between transition-transform duration-300 md:hidden ${
          visible ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col flex-1 px-6 pt-6 overflow-y-auto">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-dark-gray m-2">Páginas</h2>
            <button
              onClick={close}
              aria-label="Fechar menu"
              className="flex items-center justify-center text-dark-gray-3 hover:text-dark-gray bg-transparent border-none cursor-pointer p-1"
            >
              <X size={22} />
            </button>
          </div>

          <ul className="list-none p-0 m-0 flex flex-col gap-1">
            {menuHeader.map((item, i) => (
              <li key={i}>
                <NavLink
                  to={item.link}
                  onClick={close}
                  className={({ isActive }) =>
                    `block py-3 px-2 text-base font-medium border-b border-light-gray-2 no-underline transition-colors duration-200 ${
                      isActive
                        ? 'text-brand-primary!'
                        : 'text-dark-gray-2! hover:text-brand-primary! no-underline!'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="px-6 py-6 border-t border-light-gray-2">
          <AuthButtons onHide={close} />
        </div>
      </div>
    </>
  );
};

export default MobileMenu
import { NavLink, useLocation } from 'react-router-dom';
import { menuHeader } from '@/data/siteData';

function NavMenu() {
  const { pathname } = useLocation();

  return (
    <nav className="hidden md:block">
      <div className="max-w-7xl mx-auto px-4">
        <ul className="flex items-center gap-8 list-none">
          {menuHeader.map((item) => {
            const isHome = item.link === '/'
            const active = isHome
              ? pathname === '/'
              : item.activeOn?.some((route) => pathname.startsWith(route))

            return (
              <li key={item.link}>
                <NavLink
                  to={item.link}
                  className={`block border-b-2 py-3 text-sm font-semibold transition-colors duration-200 no-underline ${
                    active
                      ? 'border-brand-primary text-brand-primary'
                      : 'border-transparent text-dark-gray-2 hover:text-brand-primary'
                  }`}
                >
                  {item.name}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </div>
    </nav>
  );
}

export default NavMenu;
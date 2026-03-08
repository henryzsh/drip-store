import { useLocation, NavLink } from 'react-router-dom';
import { menuHeader } from '../../data/siteData';
import Logo from './Logo';
import SearchBar from './SearchBar';
import CartDropDown from "./CartDropDown";
import MobileMenu from "./MobileMenu";
import AuthButtons from "./AuthButtons";

function Header() {
  const location = useLocation()
  const currentPath = location.pathname

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">

      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-5">

          <div className="block md:hidden">
            <MobileMenu menuHeader={menuHeader} currentPath={currentPath} />
          </div>

          <Logo />

          <SearchBar />

          <div className="flex items-center gap-4 md:gap-7">
            <div className="hidden md:block">
              <AuthButtons />
            </div>

            <CartDropDown />
          </div>

        </div>
      </div>

      <nav className="hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <ul className="flex items-center gap-8 m-0 p-0 list-none">
            {menuHeader.map((item, i) => (
              <li key={i}>
                <NavLink
                  to={item.link}
                  className={({ isActive }) =>
                    `block py-3 text-sm font-semibold border-b-2 transition-colors duration-200 no-underline! ${isActive
                      ? 'text-brand-primary! border-brand-primary!'
                      : 'text-dark-gray-2! border-transparent! hover:text-brand-primary!'
                    }`
                  }
                >
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

    </header>
  );
};

export default Header
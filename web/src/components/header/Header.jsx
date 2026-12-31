import Logo from '@components/ui/Logo';
import SearchBar from './SearchBar';
import CartDropDown from "./CartDropDown";
import MobileMenu from "./MobileMenu";
import AuthButtons from "./AuthButtons";
import NavMenu from './NavMenu';
import ProfileUser from './ProfileUser';
import { useAuth } from '@/context/AuthContext';

function Header() {
  const { isAuthenticated } = useAuth();

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 md:flex md:justify-between md:gap-5">
          <div className="block md:hidden">
            <MobileMenu />
          </div>
          <Logo />
          <div className="flex items-center justify-end gap-1 md:contents">
            <SearchBar />
            <div className="flex items-center gap-4 md:gap-7">
              {!isAuthenticated && (
                <div className="hidden md:block">
                  <AuthButtons />
                </div>
              )}
              <CartDropDown />
              <ProfileUser />
            </div>
          </div>
        </div>
      </div>

      <NavMenu />
    </header>
  );
}

export default Header;
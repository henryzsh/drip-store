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
        <div className="flex items-center justify-between gap-5">
          <div className="block md:hidden">
            <MobileMenu />
          </div>
          <Logo />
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

      <NavMenu />
    </header>
  );
}

export default Header;
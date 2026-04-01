import { Link, useLocation } from 'react-router-dom';
import { User } from 'lucide-react';
// import { useAuth } from '@context/AuthContext';

function ProfileUser() {
  const { pathname } = useLocation();
//   const { user } = useAuth();
  const user = "javier"

  const isProfileRoute = pathname.startsWith('/meu-perfil');

  if (!isProfileRoute || !user) return null;

  return (
    <Link
      to="/meu-perfil"
      className="flex items-center gap-2 text-brand-primary transition-colors hover:text-brand-tertiary"
    >
      <User size={26} />
      <span className="hidden text-sm font-semibold md:inline xl:block">
        Olá, {user}
      </span>
    </Link>
  );
}

export default ProfileUser;
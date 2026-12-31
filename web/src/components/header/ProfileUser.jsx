import { Link } from 'react-router-dom';
import { LogOut, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { getFirstName } from '@/utils/text';

function ProfileUser() {
  const { user, logout } = useAuth();

  if (!user) return null;

  return (
    <div className="hidden items-center gap-4 md:flex">
      <Link
        to="/meu-perfil"
        aria-label="Meu perfil"
        className="flex items-center gap-2 text-brand-primary transition-colors hover:text-brand-tertiary"
      >
        <User size={26} />
        <span className="max-w-32 truncate text-sm font-semibold">
          Olá, {getFirstName(user.nome)}
        </span>
      </Link>
      <button
        type="button"
        onClick={logout}
        className="flex cursor-pointer items-center gap-1 text-sm font-semibold text-dark-gray-2 transition-colors hover:text-brand-primary"
      >
        <LogOut size={18} />
        Sair
      </button>
    </div>
  );
}

export default ProfileUser;

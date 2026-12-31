import { Link } from 'react-router-dom';

function AuthButtons({ onClose }) {
  return (
    <div className="flex flex-col-reverse xl:flex-row items-center gap-3">
      <Link
        to="/cadastrar"
        onClick={onClose}
        className="text-dark-gray-3! text-base hover:text-brand-primary! transition-colors duration-200 underline"
      >
        Cadastre-se
      </Link>

      <Link
        to="/entrar"
        onClick={onClose}
        className="w-full xl:w-28.5 h-10 flex items-center justify-center bg-brand-primary hover:bg-brand-tertiary text-white no-underline! text-sm font-bold rounded-lg transition-colors duration-200"
      >
        Entrar
      </Link>

    </div>
  );
}

export default AuthButtons;
import { Link } from 'react-router-dom';

function AuthButtons({ onHide }) {
  return (
    <div className="flex flex-col-reverse xl:flex-row items-center gap-3">

      <Link
        to="/cadastrar"
        onClick={onHide}
        className="text-dark-gray-3! text-base hover:text-brand-primary! transition-colors duration-200"
      >
        Cadastre-se
      </Link>

      <Link
        to="/entrar"
        onClick={onHide}
        className="w-full xl:w-28.5 h-10 flex items-center justify-center bg-brand-primary hover:bg-brand-tertiary text-white no-underline! text-sm font-bold rounded transition-colors duration-200"
      >
        Entrar
      </Link>

    </div>
  );
};

export default AuthButtons
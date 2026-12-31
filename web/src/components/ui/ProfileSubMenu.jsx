import { NavLink } from "react-router-dom";

function Submenu() {
  return (
    <div className="rounded lg:w-83.5 bg-white p-7.5">
      <h3 className="text-lg font-bold leading-5.5 tracking-[0.75px] text-dark-gray-2">
        Meu Perfil
      </h3>

      <ul className="mt-5 flex flex-col ">
        <li className="border-t border-light-gray-2 py-3 ">
          <NavLink
            to="/meu-perfil"
            end
            className={({ isActive }) =>
              `flex h-10 items-center text-sm font-bold leading-5.5 tracking-[0.75px] transition-colors ${isActive
                ? "text-brand-primary"
                : "text-light-gray hover:text-brand-primary"
              }`
            }
          >
            Meus Pedidos
          </NavLink>
        </li>

        <li className="border-t border-light-gray-2 py-3">
          <NavLink
            to="/meu-perfil/minhas-informacoes"
            className={({ isActive }) =>
              `flex h-10 items-center text-sm font-bold leading-5.5 tracking-[0.75px] transition-colors ${isActive
                ? "text-brand-primary"
                : "text-light-gray hover:text-brand-primary"
              }`
            }
          >
            Minhas Informações
          </NavLink>
        </li>

        <li className="border-t border-light-gray-2 py-3">
          <NavLink
            to="/meu-perfil/metodos-de-pagamentos"
            className={({ isActive }) =>
              `flex h-10 items-center text-sm font-bold leading-5.5 tracking-[0.75px] transition-colors ${isActive
                ? "text-brand-primary"
                : "text-light-gray hover:text-brand-primary"
              }`
            }
          >
            Métodos de Pagamentos
          </NavLink>
        </li>
      </ul>
    </div>
  );
};

export default Submenu;

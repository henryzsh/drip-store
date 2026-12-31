import { Link } from 'react-router-dom';
import { useOrders } from '@/hooks/shop/useOrders';
import { formatBRL } from '@/utils/money';

const statusCor = (status) => {
  switch (status) {
    case 'Cancelado':
      return 'text-error';
    case 'Finalizado':
      return 'text-light-gray';
    case 'Produto em trânsito':
      return 'text-warning';
    default:
      return 'text-black';
  }
};

function describeItems([first, ...others]) {
  return others.length ? `${first.name} e mais ${others.length}` : first.name;
}

function OrdersPage() {
  const { data: pedidos = [], isPending, isError } = useOrders();

  return (
    <div className="min-w-78.75 xl:w-222.5 lg:min-h-143 lg:self-start rounded bg-white mb-5 mx-5 lg:mr-25.25 px-5 py-5 lg:py-6">
      <div className="flex md:justify-between lg:items-center mb-3 lg:mb-4">
        <h1 className="text-sm leading-5.5 tracking-[0.75px] font-bold text-dark-gray-2">Meus Pedidos</h1>
        <span className="hidden md:flex text-sm leading-5.5 tracking-[0.25px] font-medium text-dark-gray-2">STATUS</span>
      </div>
      <div className="flex flex-col">
        {!pedidos.length && (
          <p className="border-t border-light-gray-2 py-5 text-sm text-dark-gray-3">
            {isPending && 'Carregando pedidos…'}
            {isError && 'Não foi possível carregar os pedidos. Tente de novo em instantes.'}
            {!isPending && !isError && 'Você ainda não fez nenhum pedido.'}
          </p>
        )}
        {pedidos.map((pedido) => (
          <div key={pedido.id} className="border-t border-light-gray-2 flex flex-col md:flex-row md:justify-between md:gap-5 items-start md:items-center py-3">
            <div className="flex items-start gap-3 lg:gap-4">
              <img src={pedido.items[0].image} alt="" className="w-[71.18px] h-14.5 shrink-0 rounded-[2.67px] bg-[#E2E3FF] object-contain" />
              <div className="flex flex-col">
                <span className="font-medium text-[10px] leading-5.5 tracking-[1px] text-light-gray">Pedido nº {pedido.id} · {new Date(pedido.created_at).toLocaleDateString('pt-BR')} · {formatBRL(pedido.total)}</span>
                <Link to={`/compra-realizada/${pedido.id}`} className="text-sm leading-5 tracking-[0.75px] font-bold text-dark-gray transition-colors hover:text-brand-primary">{describeItems(pedido.items)}</Link>
              </div>
            </div>
            <div className="w-full md:w-auto flex justify-between md:justify-end text-sm leading-5 tracking-[0.75px] font-bold mt-3">
              <span className="flex md:hidden text-[12px] leading-4 tracking-[0.5px] font-medium text-dark-gray-2">STATUS</span>
              <span className={statusCor(pedido.status)}>{pedido.status}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrdersPage;

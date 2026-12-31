export const CHECKOUT_FORM_ID = 'checkout-form';

function PayButton({ isPending }) {
  return (
    <button
      type="submit"
      form={CHECKOUT_FORM_ID}
      disabled={isPending}
      className="h-12 w-full cursor-pointer rounded-lg bg-warning text-sm font-bold text-light-gray-3 transition-all duration-200 hover:bg-warning-hover active:scale-[0.98] disabled:cursor-wait disabled:opacity-60"
    >
      {isPending ? 'Enviando pedido…' : 'Realizar Pagamento'}
    </button>
  );
}

export default PayButton;

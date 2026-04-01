import { Link } from 'react-router-dom'
import { formatBRL } from '@/utils/money'

function SummaryCard({ subtotal, shipping, discount, total }) {
    return (
        <section className="mt-2 mb-30 h-auto w-11/12 rounded bg-white p-6 xl:mt-20 xl:mb-30.75 xl:h-auto xl:w-83.5">
            <h2 className="text-dark-gray-2 mb-5 text-sm font-bold">
                RESUMO
            </h2>

            <div className="border-light-gray-2 my-5 w-full border-t" />

            <div className="mb-5 flex justify-between text-sm font-medium">
                <span className="text-light-gray">Subtotal:</span>
                <span className="text-dark-gray">{formatBRL(subtotal)}</span>
            </div>

            <div className="mb-5 flex justify-between text-sm font-medium">
                <span className="text-light-gray">Frete:</span>
                <span className="text-dark-gray">{formatBRL(shipping)}</span>
            </div>

            <div className="mb-5 flex justify-between text-sm font-medium">
                <span className="text-light-gray">Desconto:</span>
                <span className="text-dark-gray">{formatBRL(discount)}</span>
            </div>

            <div className="text-dark-gray flex justify-between text-lg font-bold">
                <span>Total</span>
                <span className="text-error">{formatBRL(total)}</span>
            </div>

            <div className="text-light-gray mb-5 text-end text-xs font-medium">
                ou 10x de {formatBRL(total / 10)} sem juros
            </div>

            <Link to="/finalizar-compra">
                <button
                    type="button"
                    className="bg-warning hover:bg-warning-hover text-light-gray-3 hover:text-white hidden h-10 w-full cursor-pointer rounded-lg text-sm font-bold transition duration-300 ease-out lg:block"
                >
                    Continuar
                </button>
            </Link>
        </section>
    );
}

export default SummaryCard;
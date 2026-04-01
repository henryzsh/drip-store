import { formatBRL } from "@/utils/money";
import { Link } from "react-router-dom";

function MobileSummary({ total }) {
    return (
        <section className="sticky bottom-0 flex w-full flex-col rounded-t-2xl bg-white p-6 lg:hidden">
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
                    className="bg-warning hover:bg-warning-hover text-light-gray-3 h-10 w-full cursor-pointer rounded-lg text-sm font-bold transition duration-300 ease-out"
                >
                    Continuar
                </button>
            </Link>
        </section>
    );
}

export default MobileSummary;
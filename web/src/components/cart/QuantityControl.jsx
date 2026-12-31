function QuantityControl({ quantity, onDecrease, onIncrease, onRemove, canIncrease }) {
    return (
        <div className="flex flex-col gap-2 lg:items-center">
            <h3 className="text-dark-gray-2 text-sm font-medium lg:hidden">
                QUANTIDADE
            </h3>

            <div className="flex items-center justify-between gap-2 lg:justify-center">
                <button
                    type="button"
                    onClick={onDecrease}
                    className="text-dark-gray-2 h-9 w-20 cursor-pointer rounded border border-light-gray-2 font-bold md:w-9"
                    aria-label="Diminuir quantidade"
                >
                    -
                </button>

                <span className="text-dark-gray-2 flex h-9 w-21.25 items-center justify-center text-xs font-bold lg:w-9">
                    {quantity}
                </span>

                <button
                    type="button"
                    onClick={onIncrease}
                    disabled={!canIncrease}
                    className="text-dark-gray-2 h-9 w-20 cursor-pointer rounded border border-light-gray-2 font-bold disabled:cursor-not-allowed disabled:opacity-40 md:w-9"
                    aria-label="Aumentar quantidade"
                >
                    +
                </button>
            </div>

            <button
                type="button"
                onClick={onRemove}
                className="text-dark-gray-2 cursor-pointer text-xs leading-7 underline underline-offset-2"
            >
                Remover item
            </button>
        </div>
    );
}

export default QuantityControl
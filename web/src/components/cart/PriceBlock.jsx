import { formatBRL } from "@/utils/money";

function PriceBlock({ title, originalPrice, finalPrice }) {
    return (
        <div className="flex items-center justify-between gap-2 lg:flex-col">
            <h3 className="text-dark-gray-2 text-sm font-medium lg:hidden">
                {title}
            </h3>

            <div className="flex items-center gap-4 lg:flex-col lg:gap-1">
                {originalPrice > finalPrice && (
                    <span className="text-light-gray-2 text-xs line-through lg:text-sm">
                        {formatBRL(originalPrice)}
                    </span>
                )}
                <span className="text-dark-gray-2 ml-2 text-base font-bold">
                    {formatBRL(finalPrice)}
                </span>
            </div>
        </div>
    );
}

export default PriceBlock;

import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from "react-router-dom";

function HeroSlider({ items }) {
    const navigate = useNavigate();
    const [index, setIndex] = useState(0);

    const next = useCallback(() => {
        setIndex((prev) => (prev + 1) % items.length);
    }, [items.length]);

    useEffect(() => {
        const timer = setInterval(next, 4000);
        return () => clearInterval(timer);
    }, [next]);

    return (
        <div className="relative w-full bg-gray-100">

            <div className="relative w-full overflow-hidden h-140">
                {items.map(({ subtitle, title, description, link, label, image }, i) => (
                    <div
                        key={i}
                        className={`absolute top-0 left-0 w-full h-full ${index === i ? 'fadein' : 'fadeout'}`}
                        style={{ pointerEvents: index === i ? 'auto' : 'none' }}
                    >
                        <div className="max-w-7xl mx-auto h-full flex flex-col-reverse xl:flex-row items-center justify-center xl:justify-between px-4 xl:px-16 xl:gap-0 relative">

                            <div className="flex flex-col items-center xl:items-start text-center xl:text-left w-full xl:w-[45%] shrink-0 z-10">
                                <span className="text-brand-primary text-sm font-semibold tracking-wide">
                                    {subtitle}
                                </span>
                                <h2 className="text-dark-gray xl:text-left text-4xl xl:text-6xl! font-bold leading-none mb-4 m-0">
                                    {title}
                                </h2>
                                <p className="text-dark-gray-3 text-base xl:text-left leading-relaxed mb-6 max-w-sm">
                                    {description}
                                </p>
                                <button
                                    onClick={() => navigate(link)}
                                    className="w-full xl:w-auto bg-brand-primary hover:bg-brand-tertiary text-white text-base font-semibold px-12 xl:px-12 py-2 xl:py-2 rounded cursor-pointer transition-colors duration-300 border-none"

                                >
                                    {label}
                                </button>
                            </div>

                            <div className="flex items-center justify-center w-full xl:w-[50%] h-full relative z-10">
                                <img
                                    src={image}
                                    alt={title}
                                    className="object-contain h-70 xl:h-80 w-auto rotate-335 drop-shadow-lg"
                                />
                            </div>

                            <div
                                className="absolute top-6 right-0 w-36 h-36 z-0 hidden xl:block rounded-full"
                                style={{
                                    backgroundImage: 'radial-gradient(#F6AA1C 1.5px, transparent 1.5px)',
                                    backgroundSize: '12px 12px',
                                }}
                            />
                        </div>
                    </div>
                ))}
            </div>

            <div className="flex justify-center items-center gap-3 py-5">
                {items.map((_, i) => (
                    <button
                        key={i}
                        onClick={() => setIndex(i)}
                        aria-label={`Ir para slide ${i + 1}`}
                        className={`rounded-full! border-none cursor-pointer transition-all duration-300 ${index === i
                            ? 'bg-brand-primary w-4 h-4'
                            : 'bg-light-gray-2 w-3 h-3 hover:bg-brand-primary'
                            }`}
                    />
                ))}
            </div>

        </div>
    );
};

export default HeroSlider;
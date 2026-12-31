import { Link } from 'react-router-dom'

function SpecialOffer({ data }) {
    const { image, title, subtitle, description, link, label } = data

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 hover:-translate-y-2 hover:scale-105 transition-transform duration-300">

            <div className="mt-3 mb-7 xl:mb-2">
                <div className="flex items-center justify-center relative">
                    <img
                        loading="lazy"
                        src={image}
                        alt={title}
                        className="max-w-full relative z-10 bottom-0"
                    />
                    <span
                        className="absolute rounded-full w-80 h-80 xl:w-96 xl:h-96 z-0"
                        style={{
                            top: '50%',
                            left: '50%',
                            transform: 'translate(-50%, -50%)',
                            background: 'linear-gradient(180deg, #d7cfef, transparent)',
                        }}
                    />
                </div>
            </div>

            <div className="flex flex-col justify-center xl:pl-6 m-2">
                <span className="text-xl xl:text-lg text-brand-primary font-bold mb-2">
                    {title}
                </span>
                <h2 className="mt-0 mb-4 text-4xl xl:text-6xl leading-tight">
                    {subtitle}
                </h2>
                <p className="m-0 mb-5 text-lg text-dark-gray-2! leading-relaxed">
                    {description}
                </p>
                <Link
                    to={link}
                    className="block w-fit py-2 px-18 font-semibold text-center transition-colors duration-300 bg-brand-primary text-white rounded-md hover:bg-brand-tertiary"
                >
                    {label}
                </Link>
            </div>

        </div>
    );
}

export default SpecialOffer;

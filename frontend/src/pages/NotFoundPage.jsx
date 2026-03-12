import { Link } from 'react-router-dom'
import { ArrowLeft, Mail } from 'lucide-react'
import Section from '../components/Section'
import Layout from '../components/Layout'

const notFound = {
    title: 'Página não Encontrada',
    description: 'A página que você está procurando não existe ou foi movida. Verifique o URL ou retorne para a página inicial.',
    button: { link: '/', label: 'Voltar para Home', icon: ArrowLeft, variant: 'primary' },

}

function NotFoundPage() {
    return (
        <Layout>
            <Section className="flex flex-col items-center justify-center text-center mx-auto xl:max-w-lg py-16">

                <div className="text-8xl text-brand-primary font-bold mb-1">404</div>

                <h2 className="text-4xl mt-0 mb-2">{notFound.title}</h2>
                <p className="mb-8 text-lg text-dark-gray-3">{notFound.description}</p>

                <Link to={notFound.button.link} title={notFound.button.label} className="w-full xl:w-auto">
                    <button className="w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded border-2 border-brand-primary bg-brand-primary text-white hover:bg-brand-tertiary hover:border-brand-tertiary transition-colors duration-300 cursor-pointer">
                        <ArrowLeft size={18} />
                        {notFound.button.label}
                    </button>
                </Link>
            </Section>
        </Layout>
    )
}

export default NotFoundPage
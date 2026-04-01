import { Link } from 'react-router-dom'
import { Home, Mail } from 'lucide-react'
import Layout from '@/components/layouts/Layout'
import Section from '@/components/ui/Section'

const underConst = {
  title: 'Página em Construção',
  description: 'Esta funcionalidade ainda está em desenvolvimento.',
  button: { link: '/', label: 'Ir para Home' },
}

function UnderConstructionPage() {
  return (
    <Layout>
      <Section className="flex flex-col items-center justify-center text-center mx-auto xl:max-w-lg py-16">

        <div className="text-8xl mb-1">🚧</div>

        <h2 className="text-4xl mt-0 mb-2">{underConst.title}</h2>
        <p className="mb-8 text-lg text-dark-gray-3">{underConst.description}</p>

        <Link to={underConst.button.link} title={underConst.button.label} className="w-full xl:w-auto">
          <button className="w-full flex items-center justify-center gap-2 px-6 py-3 font-semibold rounded border-2 border-brand-primary bg-brand-primary text-white hover:bg-brand-tertiary hover:border-brand-tertiary transition-colors duration-300 cursor-pointer">
            <Home size={18} />
            {underConst.button.label}
          </button>
        </Link>

      </Section>
    </Layout>
  )
}

export default UnderConstructionPage
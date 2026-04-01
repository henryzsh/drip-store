import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '@/components/ui/Modal'
import Input from '@components/form/Input'
import Field from '@components/form/Field'

// Mock — trocar por useAuth() quando integrar backend
const INITIAL_DATA = {
  nome: 'Francisco Antonio Pereira',
  cpf: '123.485.913-35',
  email: 'francisco@gmail.com',
  celular: '(85) 5555-5555',
  endereco: 'Rua João Pessoa, 333',
  bairro: 'Centro',
  cidade: 'Fortaleza, Ceará',
  cep: '60433-880',
}

function InfoList({ items }) {
  return (
    <dl className="text-sm font-medium leading-5.5 tracking-[0.25px]">
      {items.map((item) => (
        <div key={item.label} className="mb-2.5 flex gap-2 last:mb-0">
          <dt className="text-light-gray">{item.label}</dt>
          <dd className="text-dark-gray">{item.value || ''}</dd>
        </div>
      ))}
    </dl>
  )
}

function InformationPage() {
  const [visible, setVisible] = useState(false)
  const [userData, setUserData] = useState(INITIAL_DATA)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: userData,
  })

  const personalInfo = [
    { label: 'Nome:', value: userData.nome },
    { label: 'CPF:', value: userData.cpf },
    { label: 'Email:', value: userData.email },
    { label: 'Celular:', value: userData.celular },
  ]

  const deliveryInfo = [
    { label: 'Endereço:', value: userData.endereco },
    { label: 'Bairro:', value: userData.bairro },
    { label: 'Cidade:', value: userData.cidade },
    { label: 'CEP:', value: userData.cep },
  ]

  const openModal = () => {
    reset(userData)
    setVisible(true)
  }

  const onSubmit = (data) => {
    setUserData(data)
    setVisible(false)
  }

  return (
    <div>
      <section className="mx-5 flex h-auto min-w-78.75 flex-col items-start justify-start rounded bg-white p-5 font-sans lg:mr-25.25 lg:h-116.5 lg:w-222.5">

        <div className="mt-1 flex w-full items-center justify-between">
          <h4 className="text-sm font-bold leading-5.5 tracking-[0.75px] text-dark-gray-2">
            Minhas Informações
          </h4>
          <button
            type="button"
            className="mr-3 text-sm font-semibold cursor-pointer tracking-wide text-brand-primary underline underline-offset-[3px] transition-colors hover:text-brand-tertiary lg:mr-4"
            onClick={openModal}
          >
            Editar
          </button>
        </div>

        <hr className="my-3 w-full border-light-gray-2" />

        <div>
          <h3 className="mb-2 text-base font-bold tracking-[0.75px] text-dark-gray-2">
            Informações Pessoais
          </h3>
          <InfoList items={personalInfo} />
        </div>

        <hr className="my-3 w-full border-light-gray-2" />

        <div>
          <h3 className="mb-2 text-base font-bold tracking-[0.75px] text-dark-gray-2">
            Informações de Entrega
          </h3>
          <InfoList items={deliveryInfo} />
        </div>

      </section>

      <Modal visible={visible} onClose={() => setVisible(false)}>
        <div className="h-145 w-78.75 overflow-auto rounded bg-white px-3 pt-5 shadow transition-all lg:h-116.5 lg:w-175 lg:px-5 lg:pt-3">
          <form
            className="flex flex-col items-end lg:flex-row lg:gap-10"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="w-full rounded p-1">
              <h3 className="my-1 text-dark-gray">Informações Pessoais</h3>
              <hr className="mb-3 border-light-gray-2" />

              <Field label="Nome" htmlFor="nome" error={errors.nome?.message}>
                <Input
                  id="nome"
                  className="h-12 text-sm"
                  {...register('nome', { required: 'O nome é obrigatório.' })}
                />
              </Field>

              <Field label="CPF" htmlFor="cpf" error={errors.cpf?.message}>
                <Input
                  id="cpf"
                  className="h-12 text-sm"
                  {...register('cpf', { required: 'O CPF é obrigatório.' })}
                />
              </Field>

              <Field label="Email" htmlFor="email" error={errors.email?.message}>
                <Input
                  id="email"
                  type="email"
                  autoComplete="email"
                  className="h-12 text-sm"
                  {...register('email', {
                    required: 'O email é obrigatório.',
                    pattern: {
                      value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                      message: 'O email é inválido.',
                    },
                  })}
                />
              </Field>

              <Field label="Celular" htmlFor="celular" error={errors.celular?.message}>
                <Input
                  id="celular"
                  className="h-12 text-sm"
                  {...register('celular')}
                />
              </Field>
            </div>

            <div className="w-full rounded p-1">
              <h3 className="mb-1 text-dark-gray">Informações de Entrega</h3>
              <hr className="mb-3 border-light-gray-2" />

              <Field label="Endereço" htmlFor="endereco" error={errors.endereco?.message}>
                <Input id="endereco" className="h-12 text-sm" {...register('endereco')} />
              </Field>

              <Field label="Bairro" htmlFor="bairro" error={errors.bairro?.message}>
                <Input id="bairro" className="h-12 text-sm" {...register('bairro')} />
              </Field>

              <Field label="Cidade" htmlFor="cidade" error={errors.cidade?.message}>
                <Input id="cidade" className="h-12 text-sm" {...register('cidade')} />
              </Field>

              <Field label="CEP" htmlFor="cep" error={errors.cep?.message}>
                <Input id="cep" className="h-12 text-sm" {...register('cep')} />
              </Field>
            </div>

            <div className="mt-1 flex w-full items-center justify-center gap-2 lg:absolute lg:right-5 lg:bottom-4 lg:justify-end">
              <button
                type="submit"
                className="mb-4 h-11 w-28 rounded bg-brand-primary px-4 py-2 text-sm font-bold tracking-wider text-light-gray-3 shadow-md transition-colors hover:bg-brand-tertiary cursor-pointer"
              >
                Salvar
              </button>
              <button
                type="button"
                className="mb-4 h-11 w-28 rounded px-4 py-2 text-sm font-bold tracking-wider border text-brand-primary bg-light-gray-2 border-light-gray-2 hover:border-brand-primary hover:shadow-md cursor-pointer"
                onClick={() => setVisible(false)}
              >
                Cancelar
              </button>
            </div>

          </form>
        </div>
      </Modal>
    </div>
  );
}

export default InformationPage;
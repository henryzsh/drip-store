import { useState } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '@/components/ui/Modal'
import InfoList from '@/components/ui/InfoList'
import MaskedField from '@/components/form/MaskedField'
import TextField from '@/components/form/TextField'
import { useAuth } from '@/context/AuthContext'
import { useUpdateUser } from '@/hooks/auth/useAuthActions'
import { emailRule, validateCep, validateCpf, validateFullName, validatePhone } from '@/utils/validation'

const inputSize = 'h-12 text-sm'

function EditForm({ user, onClose }) {
  const { mutate: updateUser, isPending, error } = useUpdateUser()
  const { register, handleSubmit, control, watch, formState: { errors } } = useForm({ defaultValues: user, shouldUnregister: true })
  const changedEmail = (watch('email') ?? user.email).trim().toLowerCase() !== user.email

  const text = (name) => ({ name, register, error: errors[name], className: inputSize })
  const masked = (name) => ({ name, control, error: errors[name], className: inputSize })

  return (
    <form
      noValidate
      className="w-78.75 bg-white p-5 lg:w-175"
      onSubmit={handleSubmit((data) => updateUser({ id: user.id, ...data }, { onSuccess: onClose }))}
    >
      <div className="flex flex-col lg:flex-row lg:gap-10">
        <div className="w-full">
          <h3 className="my-1 text-dark-gray">Informações Pessoais</h3>
          <hr className="mb-3 border-light-gray-2" />
          <TextField {...text('nome')} label="Nome" rules={{ required: 'O nome é obrigatório.', validate: validateFullName }} />
          <MaskedField {...masked('cpf')} label="CPF" mask="000.000.000-00" rules={{ required: 'O CPF é obrigatório.', validate: validateCpf }} />
          <TextField
            {...text('email')}
            label="Email"
            type="email"
            autoComplete="email"
            rules={{
              required: 'O email é obrigatório.',
              pattern: emailRule,
              setValueAs: (value) => value.trim().toLowerCase(),
            }}
          />
          {changedEmail && (
            <TextField
              {...text('senhaAtual')}
              label="Senha atual"
              type="password"
              autoComplete="current-password"
              rules={{ required: 'Informe a senha atual para trocar o email.' }}
            />
          )}
          <MaskedField {...masked('celular')} label="Celular" mask="(00) 00000-0000" rules={{ required: 'O celular é obrigatório.', validate: validatePhone }} />
        </div>

        <div className="w-full">
          <h3 className="my-1 text-dark-gray">Informações de Entrega</h3>
          <hr className="mb-3 border-light-gray-2" />
          <MaskedField {...masked('cep')} label="CEP" mask="00000-000" rules={{ required: 'O CEP é obrigatório.', validate: validateCep }} />
          <TextField {...text('rua')} label="Endereço" rules={{ required: 'O endereço é obrigatório.' }} />
          <TextField {...text('numero')} label="Número" rules={{ required: 'O número é obrigatório.' }} />
          <TextField {...text('complemento')} label="Complemento" />
          <TextField {...text('bairro')} label="Bairro" rules={{ required: 'O bairro é obrigatório.' }} />
          <TextField {...text('cidade')} label="Cidade" rules={{ required: 'A cidade é obrigatória.' }} />
          <TextField {...text('estado')} label="Estado" rules={{ required: 'O estado é obrigatório.' }} />
        </div>
      </div>

      {error && <p role="alert" className="mb-3 text-sm text-error">{error.message}</p>}

      <div className="mt-1 flex items-center justify-center gap-2 lg:justify-end">
        <button
          type="submit"
          disabled={isPending}
          className="h-11 w-28 cursor-pointer rounded bg-brand-primary px-4 py-2 text-sm font-bold tracking-wider text-light-gray-3 shadow-md transition-colors hover:bg-brand-tertiary disabled:cursor-wait disabled:opacity-60"
        >
          Salvar
        </button>
        <button
          type="button"
          className="h-11 w-28 cursor-pointer rounded border border-light-gray-2 bg-light-gray-2 px-4 py-2 text-sm font-bold tracking-wider text-brand-primary hover:border-brand-primary hover:shadow-md"
          onClick={onClose}
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}

function InformationPage() {
  const { user } = useAuth()
  const [visible, setVisible] = useState(false)
  const close = () => setVisible(false)

  const personalInfo = [
    { label: 'Nome:', value: user.nome },
    { label: 'CPF:', value: user.cpf },
    { label: 'Email:', value: user.email },
    { label: 'Celular:', value: user.celular },
  ]

  const deliveryInfo = [
    { label: 'Endereço:', value: [user.rua, user.numero, user.complemento].filter(Boolean).join(', ') },
    { label: 'Bairro:', value: user.bairro },
    { label: 'Cidade:', value: [user.cidade, user.estado].filter(Boolean).join(', ') },
    { label: 'CEP:', value: user.cep },
  ]

  return (
    <div className="w-full min-w-0 lg:flex-1 xl:w-auto xl:flex-none">
      <section className="mx-5 flex flex-col items-start justify-start rounded bg-white p-5 font-sans lg:min-h-116.5 xl:mr-25.25 xl:w-222.5">

        <div className="mt-1 flex w-full items-center justify-between">
          <h1 className="text-sm font-bold leading-5.5 tracking-[0.75px] text-dark-gray-2">
            Minhas Informações
          </h1>
          <button
            type="button"
            className="mr-3 text-sm font-semibold cursor-pointer tracking-wide text-brand-primary underline underline-offset-[3px] transition-colors hover:text-brand-tertiary lg:mr-4"
            onClick={() => setVisible(true)}
          >
            Editar
          </button>
        </div>

        <hr className="my-3 w-full border-light-gray-2" />

        <div className="w-full">
          <h2 className="mb-2 text-base font-bold tracking-[0.75px] text-dark-gray-2">
            Informações Pessoais
          </h2>
          <InfoList items={personalInfo} />
        </div>

        <hr className="my-3 w-full border-light-gray-2" />

        <div className="w-full">
          <h2 className="mb-2 text-base font-bold tracking-[0.75px] text-dark-gray-2">
            Informações de Entrega
          </h2>
          <InfoList items={deliveryInfo} />
        </div>

      </section>

      <Modal visible={visible} onClose={close} label="Editar informações">
        <EditForm user={user} onClose={close} />
      </Modal>
    </div>
  );
}

export default InformationPage;

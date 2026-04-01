import { useForm } from 'react-hook-form';
import { IMaskInput } from 'react-imask';
import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import AuthLayout from '@/components/layouts/AuthLayout';
import { useCreateAddress } from '@hooks/auth/useAuthActions';
import { useCreateUser } from '@hooks/auth/useAuthActions';
import Field from '@/components/form/Field';
import Input from '@/components/form/Input';

const InputClass = "w-full h-[60px] rounded-lg px-3 text-base bg-light-gray-3 text-dark-gray-3 border border-transparent focus:outline-none focus:border-brand-primary transition-colors duration-200"

function RegisterCompletePage() {
  const { state } = useLocation();
  const navigate = useNavigate()
  const email = state?.email || "";
  const { register, handleSubmit, setValue, formState: { errors } } = useForm()
  const { mutateAsync: createUser } = useCreateUser()
  const { mutateAsync: createAddress } = useCreateAddress()

  useEffect(() => {
    if (email) {
      setValue('usuario_email', email);
    }
  }, [email, setValue])


  const carregarEndereco = async (cep) => {
    const cepLimpo = cep.replace(/\D/g, '')
    if (cepLimpo.length !== 8) return

    try {
      const res = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      const data = await res.json()

      if (data.erro) return

      setValue('endereco_cep', cep)
      setValue('endereco_rua', data.logradouro)
      setValue('endereco_bairro', data.bairro)
      setValue('endereco_cidade', data.localidade)
      setValue('endereco_estado', data.uf)
    } catch (error) {
      console.error('Erro ao buscar CEP:', error)
    }
  }

  const onSubmit = async (dados) => {
    try {
      const {
        endereco_cep,
        endereco_rua,
        endereco_numero,
        endereco_complemento,
        endereco_bairro,
        endereco_cidade,
        endereco_estado,
      } = dados

      const endereco = {
        endereco_cep,
        endereco_rua,
        endereco_numero,
        endereco_complemento,
        endereco_bairro,
        endereco_cidade,
        endereco_estado,
      }

      const usuario = {
        ...dados,
        usuario_senha: dados.usuario_cpf.replace(/\D/g, ''),
      }

      const response = await createUser(usuario)

      await createAddress({
        ...endereco,
        usuario_id: response.usuario_id,
      })

      alert(response.detail)
      navigate('/entrar')
    } catch (error) {
      console.error('Erro ao criar conta:', error)
    }
  }

  return (
    <AuthLayout>
      <main className="bg-brand-auth py-2 min-h-screen">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="max-w-187.5 mx-auto px-4 pb-20"
        >
          <h2 className="text-3xl font-bold text-dark-gray tracking-wide leading-9 mt-12 mb-4">
            Criar Conta
          </h2>

          <section className="bg-white rounded p-7 flex flex-col gap-1">
            <h4 className="text-sm font-bold tracking-wider text-dark-gray-2 pb-5 mb-5 border-b-2 border-light-gray-2">
              Informações Pessoais
            </h4>

            <Field label="Nome Completo *" error={errors.usuario_nome?.message}>
              <Input
                id="nomecompleto"
                type="text"
                placeholder="Insira seu nome"
                className={Input}
                {...register('usuario_nome', { required: 'O nome é obrigatório.' })}
              />
            </Field>

            <Field label="CPF *" error={errors.usuario_cpf?.message}>
              <IMaskInput
                id="cpf"
                mask="000.000.000-00"
                placeholder="Insira seu CPF"
                className={InputClass}
                onAccept={(value) => setValue('usuario_cpf', value)}
                {...register('usuario_cpf', { required: 'O CPF é obrigatório.' })}
              />
            </Field>

            <Field label="E-mail *" error={errors.usuario_email?.message}>
              <Input
                id="email"
                type="email"
                placeholder="Insira seu e-mail"
                className={Input}
                {...register('usuario_email', { required: 'O e-mail é obrigatório.' })}
              />
            </Field>

            <Field label="Celular *" error={errors.usuario_celular?.message}>
              <IMaskInput
                id="celular"
                mask="(00) 00000-0000"
                placeholder="Insira seu celular"
                className={InputClass}
                onAccept={(value) => setValue('usuario_celular', value)}
                {...register('usuario_celular', { required: 'O celular é obrigatório.' })}
              />
            </Field>
          </section>

          <section className="bg-white rounded p-7 flex flex-col gap-1 mt-3">
            <h4 className="text-sm font-bold tracking-wider text-dark-gray-2 pb-5 mb-5 border-b-2 border-light-gray-2">
              Informações de Entrega
            </h4>

            <Field label="CEP *" error={errors.endereco_cep?.message}>
              <IMaskInput
                id="cep"
                mask="00000-000"
                placeholder="Insira seu CEP"
                className={InputClass}
                onAccept={(value) => {
                  setValue('endereco_cep', value)
                  if (value.replace(/\D/g, '').length === 8) {
                    carregarEndereco(value)
                  }
                }}
                {...register('endereco_cep', { required: 'O CEP é obrigatório.' })}
              />
            </Field>

            <Field label="Endereço *" error={errors.endereco_rua?.message}>
              <Input
                id="endereco"
                type="text"
                placeholder="Insira seu endereço"
                className={Input}
                {...register('endereco_rua', { required: 'O endereço é obrigatório.' })}
              />
            </Field>

            <Field label="Número *" error={errors.endereco_numero?.message}>
              <Input
                id="numero"
                type="text"
                placeholder="Insira seu número"
                className={Input}
                {...register('endereco_numero', { required: 'O número é obrigatório.' })}
              />
            </Field>

            <Field label="Complemento">
              <Input
                id="complemento"
                type="text"
                placeholder="Insira o complemento"
                className={Input}
                {...register('endereco_complemento')}
              />
            </Field>

            <Field label="Bairro *" error={errors.endereco_bairro?.message}>
              <Input
                id="bairro"
                type="text"
                placeholder="Insira seu bairro"
                className={Input}
                {...register('endereco_bairro', { required: 'O bairro é obrigatório.' })}
              />
            </Field>

            <Field label="Cidade *" error={errors.endereco_cidade?.message}>
              <Input
                id="cidade"
                type="text"
                placeholder="Insira sua cidade"
                className={Input}
                {...register('endereco_cidade', { required: 'A cidade é obrigatória.' })}
              />
            </Field>

            <Field label="Estado *" error={errors.endereco_estado?.message}>
              <Input
                id="uf"
                type="text"
                placeholder="Insira seu estado"
                className={Input}
                {...register('endereco_estado', { required: 'O estado é obrigatório.' })}
              />
            </Field>
          </section>

          <section className="mt-6">
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="newsletter"
                className="w-5 h-5 mt-1 accent-brand-primary cursor-pointer shrink-0"
              />
              <label
                htmlFor="newsletter"
                className="text-sm font-medium text-dark-gray-2 leading-6 tracking-wide cursor-pointer"
              >
                Quero receber por email ofertas e novidades das lojas da Digital Store.
                A frequência de envios pode variar de acordo com a interação do cliente.
              </label>
            </div>

            <button
              type="submit"
              className="w-full h-12 mt-8 bg-brand-primary hover:bg-brand-tertiary text-white font-bold text-base rounded border-none cursor-pointer transition-colors duration-300"
            >
              Criar Conta
            </button>
          </section>

        </form>
      </main>
    </AuthLayout>
  );
}

export default RegisterCompletePage;
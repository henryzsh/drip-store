import { Controller, useForm } from 'react-hook-form';
import { IMaskInput } from 'react-imask';

import Field from '../form/Field';
import Input from '../form/Input';

const inputClass =
  'w-full h-[60px] rounded-lg border border-transparent bg-light-gray-3 px-3 text-base text-dark-gray-3 transition-colors duration-200 focus:border-brand-primary focus:outline-none';

export default function CheckoutForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      nomeCompleto: '',
      cpf: '',
      email: '',
      celular: '',
      endereco: '',
      bairro: '',
      cep: '',
      complemento: '',
      paymentMethod: '',
      cardNumber: '',
      cardExpireDate: '',
      cardCvv: '',
    },
  });

  const onSubmit = (data) => {
    console.log('checkout data:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-2.5">
      <section className="rounded bg-white p-7">
        <h4 className="mb-5 border-b-2 border-light-gray-2 pb-5 text-sm font-bold tracking-wider text-dark-gray-2">
          Informações Pessoais
        </h4>

        <Field label="Nome Completo *" htmlFor="nomeCompleto" error={errors.nomeCompleto?.message}>
          <Input
            id="nomeCompleto"
            type="text"
            placeholder="Insira seu nome"
            {...register('nomeCompleto', {
              required: 'O nome é obrigatório.',
            })}
          />
        </Field>

        <Field label="CPF *" htmlFor="cpf" error={errors.cpf?.message}>
          <Controller
            name="cpf"
            control={control}
            rules={{ required: 'O CPF é obrigatório.' }}
            render={({ field }) => (
              <IMaskInput
                id="cpf"
                mask="000.000.000-00"
                placeholder="Insira seu CPF"
                className={inputClass}
                value={field.value || ''}
                onAccept={(value) => field.onChange(value)}
              />
            )}
          />
        </Field>

        <Field label="E-mail *" htmlFor="email" error={errors.email?.message}>
          <Input
            id="email"
            type="email"
            placeholder="Insira seu e-mail"
            autoComplete="email"
            {...register('email', {
              required: 'O e-mail é obrigatório.',
            })}
          />
        </Field>

        <Field label="Celular *" htmlFor="celular" error={errors.celular?.message}>
          <Controller
            name="celular"
            control={control}
            rules={{ required: 'O celular é obrigatório.' }}
            render={({ field }) => (
              <IMaskInput
                id="celular"
                mask="(00) 00000-0000"
                placeholder="Insira seu celular"
                className={inputClass}
                value={field.value || ''}
                onAccept={(value) => field.onChange(value)}
              />
            )}
          />
        </Field>
      </section>

      <section className="rounded bg-white p-7">
        <h4 className="mb-5 border-b-2 border-light-gray-2 pb-5 text-sm font-bold tracking-wider text-dark-gray-2">
          Informações de Entrega
        </h4>

        <Field label="Endereço *" htmlFor="endereco" error={errors.endereco?.message}>
          <Input
            id="endereco"
            type="text"
            placeholder="Insira seu endereço"
            {...register('endereco', {
              required: 'O endereço é obrigatório.',
            })}
          />
        </Field>

        <Field label="Bairro *" htmlFor="bairro" error={errors.bairro?.message}>
          <Input
            id="bairro"
            type="text"
            placeholder="Insira seu bairro"
            {...register('bairro', {
              required: 'O bairro é obrigatório.',
            })}
          />
        </Field>

        <Field label="CEP *" htmlFor="cep" error={errors.cep?.message}>
          <Controller
            name="cep"
            control={control}
            rules={{ required: 'O CEP é obrigatório.' }}
            render={({ field }) => (
              <IMaskInput
                id="cep"
                mask="00000-000"
                placeholder="Insira seu CEP"
                className={inputClass}
                value={field.value || ''}
                onAccept={(value) => field.onChange(value)}
              />
            )}
          />
        </Field>

        <Field label="Complemento" htmlFor="complemento" error={errors.complemento?.message}>
          <Input
            id="complemento"
            type="text"
            placeholder="Insira o complemento"
            {...register('complemento')}
          />
        </Field>
      </section>

      <section className="rounded bg-white p-7">
        <h4 className="mb-5 border-b-2 border-light-gray-2 pb-5 text-sm font-bold tracking-wider text-dark-gray-2">
          Informações de Pagamento
        </h4>

        <Field label="Forma de pagamento *" error={errors.paymentMethod?.message}>
          <div className="flex gap-3">
            <label className="flex items-center gap-2 text-sm text-dark-gray-2">
              <input
                type="radio"
                value="credit"
                {...register('paymentMethod', {
                  required: 'Escolha uma forma de pagamento.',
                })}
              />
              Cartão de Crédito
            </label>

            <label className="flex items-center gap-2 text-sm text-dark-gray-2">
              <input
                type="radio"
                value="debit"
                {...register('paymentMethod', {
                  required: 'Escolha uma forma de pagamento.',
                })}
              />
              Cartão de Débito
            </label>
          </div>
        </Field>

        <div className="flex flex-col gap-5 xl:flex-row justify-between">
          <Field label="Número do Cartão *" htmlFor="cardNumber" error={errors.cardNumber?.message}>
            <Controller
              name="cardNumber"
              control={control}
              rules={{ required: 'O número do cartão é obrigatório.' }}
              render={({ field }) => (
                <IMaskInput
                  id="cardNumber"
                  mask="0000 0000 0000 0000"
                  placeholder="Insira o número do cartão"
                  className={inputClass}
                  value={field.value || ''}
                  onAccept={(value) => field.onChange(value)}
                />
              )}
            />
          </Field>

          <Field
            label="Data de Validade do Cartão *"
            htmlFor="cardExpireDate"
            error={errors.cardExpireDate?.message}
          >
            <Controller
              name="cardExpireDate"
              control={control}
              rules={{ required: 'A data de validade é obrigatória.' }}
              render={({ field }) => (
                <IMaskInput
                  id="cardExpireDate"
                  mask="00/00"
                  placeholder="MM/AA"
                  className={inputClass}
                  value={field.value || ''}
                  onAccept={(value) => field.onChange(value)}
                />
              )}
            />
          </Field>  

        </div>


        <Field label="CVV *" htmlFor="cardCvv" error={errors.cardCvv?.message}>
          <Controller
            name="cardCvv"
            control={control}
            rules={{ required: 'O CVV é obrigatório.' }}
            render={({ field }) => (
              <IMaskInput
                id="cardCvv"
                mask="000"
                placeholder="Insira o CVV"
                className={inputClass}
                value={field.value || ''}
                onAccept={(value) => field.onChange(value)}
              />
            )}
          />
        </Field>

        <button
          type="submit"
          className="mt-6 h-12 w-full rounded-lg bg-warning text-sm font-bold text-light-gray-3 transition-all duration-200 hover:bg-warning-hover active:scale-[0.98]"
        >
          Realizar Pagamento
        </button>
      </section>
    </form>
  );
}
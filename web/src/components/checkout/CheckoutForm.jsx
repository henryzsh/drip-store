import { useForm } from 'react-hook-form';
import Field from '@/components/form/Field';
import MaskedField from '@/components/form/MaskedField';
import TextField from '@/components/form/TextField';
import { useAuth } from '@/context/AuthContext';
import { findAddress } from '@/services/cep';
import { getLastDigits } from '@/utils/payment';
import {
  emailRule, validateCardNumber, validateCep, validateCpf, validateCvv, validateExpiry, validateFullName, validatePhone,
} from '@/utils/validation';
import PayButton, { CHECKOUT_FORM_ID } from './PayButton';

const paymentMethods = [
  { value: 'credit', text: 'Cartão de Crédito' },
  { value: 'debit', text: 'Cartão de Débito' },
];

// número, validade e CVV do cartão não saem daqui
const toOrderData = (data) => ({
  customer: { name: data.nome, cpf: data.cpf, email: data.email, phone: data.celular },
  delivery: {
    street: data.endereco,
    district: data.bairro,
    city: data.cidade,
    state: data.estado,
    zipcode: data.cep,
    complement: data.complemento,
  },
  payment: { method: data.paymentMethod, holder: data.cardHolder, last4: getLastDigits(data.cardNumber) },
});

function FormSection({ title, children }) {
  return (
    <section className="rounded bg-white p-7">
      <h4 className="mb-5 border-b-2 border-light-gray-2 pb-5 text-sm font-bold tracking-wider text-dark-gray-2">
        {title}
      </h4>
      {children}
    </section>
  );
}

function CheckoutForm({ onPay, isPending, errorMessage }) {
  const { user } = useAuth();
  const { register, handleSubmit, control, setValue, formState: { errors } } = useForm({
    defaultValues: {
      nome: user.nome,
      cpf: user.cpf,
      email: user.email,
      celular: user.celular,
      endereco: [user.rua, user.numero].filter(Boolean).join(', '),
      bairro: user.bairro,
      cidade: user.cidade,
      estado: user.estado,
      cep: user.cep,
      complemento: user.complemento,
      paymentMethod: '',
      cardHolder: '',
      cardNumber: '',
      cardExpireDate: '',
      cardCvv: '',
    },
  });

  const text = (name) => ({ name, register, error: errors[name] });
  const masked = (name) => ({ name, control, error: errors[name] });

  const fillAddress = async (cep) => {
    if (cep === user.cep) return;
    const address = await findAddress(cep);
    if (!address) return;
    const { rua: endereco, ...rest } = address;
    Object.entries({ endereco, ...rest }).forEach(([field, value]) => setValue(field, value, { shouldValidate: !!value }));
  };

  return (
    <form
      id={CHECKOUT_FORM_ID}
      onSubmit={handleSubmit((data) => onPay(toOrderData(data)))}
      noValidate
      className="flex flex-col gap-2.5"
    >
      <FormSection title="Informações Pessoais">
        <TextField
          {...text('nome')}
          label="Nome Completo *"
          placeholder="Insira seu nome"
          autoComplete="name"
          rules={{ required: 'O nome é obrigatório.', validate: validateFullName }}
        />
        <MaskedField
          {...masked('cpf')}
          label="CPF *"
          mask="000.000.000-00"
          placeholder="Insira seu CPF"
          rules={{ required: 'O CPF é obrigatório.', validate: validateCpf }}
        />
        <TextField
          {...text('email')}
          label="E-mail *"
          type="email"
          placeholder="Insira seu e-mail"
          autoComplete="email"
          rules={{ required: 'O e-mail é obrigatório.', pattern: emailRule }}
        />
        <MaskedField
          {...masked('celular')}
          label="Celular *"
          mask="(00) 00000-0000"
          placeholder="Insira seu celular"
          rules={{ required: 'O celular é obrigatório.', validate: validatePhone }}
        />
      </FormSection>

      <FormSection title="Informações de Entrega">
        <MaskedField
          {...masked('cep')}
          label="CEP *"
          mask="00000-000"
          placeholder="Insira seu CEP"
          onComplete={fillAddress}
          rules={{ required: 'O CEP é obrigatório.', validate: validateCep }}
        />
        <TextField
          {...text('endereco')}
          label="Endereço *"
          placeholder="Rua e número"
          rules={{ required: 'O endereço é obrigatório.' }}
        />
        <TextField
          {...text('bairro')}
          label="Bairro *"
          placeholder="Insira seu bairro"
          rules={{ required: 'O bairro é obrigatório.' }}
        />
        <TextField
          {...text('cidade')}
          label="Cidade *"
          placeholder="Insira sua cidade"
          rules={{ required: 'A cidade é obrigatória.' }}
        />
        <TextField
          {...text('estado')}
          label="Estado *"
          placeholder="Insira seu estado"
          rules={{ required: 'O estado é obrigatório.' }}
        />
        <TextField {...text('complemento')} label="Complemento" placeholder="Insira o complemento" />
      </FormSection>

      <FormSection title="Informações de Pagamento">
        <p className="mb-5 rounded bg-light-gray-3 p-3 text-sm text-dark-gray-2">
          Loja de demonstração: nada é cobrado. Não use um cartão de verdade.
        </p>

        <Field label="Forma de pagamento *" error={errors.paymentMethod?.message}>
          <div className="flex flex-wrap gap-3">
            {paymentMethods.map(({ value, text }) => (
              <label key={value} className="flex items-center gap-2 text-sm text-dark-gray-2">
                <input
                  type="radio"
                  value={value}
                  {...register('paymentMethod', { required: 'Escolha uma forma de pagamento.' })}
                />
                {text}
              </label>
            ))}
          </div>
        </Field>

        <TextField
          {...text('cardHolder')}
          label="Nome do Titular *"
          placeholder="Como está no cartão"
          autoComplete="off"
          rules={{ required: 'O nome do titular é obrigatório.' }}
        />

        <div className="flex flex-col xl:flex-row xl:gap-5 xl:*:flex-1">
          <MaskedField
            {...masked('cardNumber')}
            label="Número do Cartão *"
            mask="0000 0000 0000 0000"
            placeholder="Insira o número do cartão"
            autoComplete="off"
            rules={{ required: 'O número do cartão é obrigatório.', validate: validateCardNumber }}
          />
          <MaskedField
            {...masked('cardExpireDate')}
            label="Data de Validade do Cartão *"
            mask="00/00"
            placeholder="MM/AA"
            autoComplete="off"
            rules={{ required: 'A data de validade é obrigatória.', validate: validateExpiry }}
          />
        </div>

        <MaskedField
          {...masked('cardCvv')}
          label="CVV *"
          mask="000"
          placeholder="Insira o CVV"
          autoComplete="off"
          rules={{ required: 'O CVV é obrigatório.', validate: validateCvv }}
        />

        {errorMessage && <p role="alert" className="mb-3 text-sm text-error">{errorMessage}</p>}
        <div className="mt-6">
          <PayButton isPending={isPending} />
        </div>
      </FormSection>
    </form>
  );
}

export default CheckoutForm;

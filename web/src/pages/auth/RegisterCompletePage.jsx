import { useForm } from 'react-hook-form';
import { Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '@/components/layouts/AuthLayout';
import MaskedField from '@/components/form/MaskedField';
import TextField from '@/components/form/TextField';
import { useAuth } from '@/context/AuthContext';
import { useCreateUser } from '@/hooks/auth/useAuthActions';
import { findAddress } from '@/services/cep';
import { emailRule, validateCep, validateCpf, validateFullName, validatePhone } from '@/utils/validation';

function FormSection({ title, children }) {
  return (
    <section className="mb-3 flex flex-col gap-1 rounded bg-white p-7">
      <h4 className="mb-5 border-b-2 border-light-gray-2 pb-5 text-sm font-bold tracking-wider text-dark-gray-2">
        {title}
      </h4>
      {children}
    </section>
  );
}

function RegisterCompletePage() {
  const { state } = useLocation();
  const { isAuthenticated } = useAuth();
  const { mutate: createUser, isPending, error } = useCreateUser();
  const { register, handleSubmit, control, setValue, getValues, formState: { errors } } = useForm({
    defaultValues: { email: state?.email ?? '' },
  });

  // a conta criada já entra logada
  if (isAuthenticated) return <Navigate to={state?.from || '/'} replace />;

  const text = (name) => ({ name, register, error: errors[name] });
  const masked = (name) => ({ name, control, error: errors[name] });

  const fillAddress = async (cep) => {
    const address = await findAddress(cep);
    if (!address) return;
    Object.entries(address).forEach(([field, value]) => setValue(field, value, { shouldValidate: !!value }));
  };

  return (
    <AuthLayout>
      <div className="min-h-screen bg-brand-auth py-2">
        <form
          onSubmit={handleSubmit((data) => createUser(data))}
          noValidate
          className="mx-auto max-w-187.5 px-4 pb-20"
        >
          <h1 className="mt-12 mb-4 text-3xl leading-9 font-bold tracking-wide text-dark-gray">
            Criar Conta
          </h1>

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
              rules={{
                required: 'O e-mail é obrigatório.',
                pattern: emailRule,
                setValueAs: (value) => value.trim().toLowerCase(),
              }}
            />
            <MaskedField
              {...masked('celular')}
              label="Celular *"
              mask="(00) 00000-0000"
              placeholder="Insira seu celular"
              rules={{ required: 'O celular é obrigatório.', validate: validatePhone }}
            />
            <TextField
              {...text('senha')}
              label="Senha *"
              type="password"
              placeholder="No mínimo 8 caracteres"
              autoComplete="new-password"
              rules={{
                required: 'A senha é obrigatória.',
                minLength: { value: 8, message: 'A senha deve ter no mínimo 8 caracteres.' },
              }}
            />
            <TextField
              {...text('confirmarSenha')}
              label="Confirmar senha *"
              type="password"
              placeholder="Repita a senha"
              autoComplete="new-password"
              rules={{ validate: (value) => value === getValues('senha') || 'As senhas não são iguais.' }}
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
              {...text('rua')}
              label="Endereço *"
              placeholder="Insira seu endereço"
              rules={{ required: 'O endereço é obrigatório.' }}
            />
            <TextField
              {...text('numero')}
              label="Número *"
              placeholder="Insira seu número"
              rules={{ required: 'O número é obrigatório.' }}
            />
            <TextField {...text('complemento')} label="Complemento" placeholder="Insira o complemento" />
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
          </FormSection>

          <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm leading-6 font-medium tracking-wide text-dark-gray-2">
            <input type="checkbox" className="mt-1 h-5 w-5 shrink-0 cursor-pointer accent-brand-primary" />
            Quero receber por email ofertas e novidades das lojas da Digital Store.
            A frequência de envios pode variar de acordo com a interação do cliente.
          </label>

          {error && <p role="alert" className="mt-6 text-sm text-error">{error.message}</p>}

          <button
            type="submit"
            disabled={isPending}
            className="mt-8 h-12 w-full cursor-pointer rounded border-none bg-brand-primary text-base font-bold text-white transition-colors duration-300 hover:bg-brand-tertiary disabled:cursor-wait disabled:opacity-60"
          >
            {isPending ? 'Criando conta…' : 'Criar Conta'}
          </button>
        </form>
      </div>
    </AuthLayout>
  );
}

export default RegisterCompletePage;

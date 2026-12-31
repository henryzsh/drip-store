import { useForm } from 'react-hook-form';
import { Link, Navigate, useLocation } from 'react-router-dom';
import AuthLayout from '@/components/layouts/AuthLayout';
import { useLogin } from '@hooks/auth/useAuthActions';
import { useAuth } from '@context/AuthContext';
import { emailRule } from '@/utils/validation';
import TextField from '@/components/form/TextField';
import pexelsMelvin from '@/assets/images/auth/pexels-melvin.webp';
import pexelsMelvin2 from '@/assets/images/auth/pexels-melvin-2.webp';

function LoginPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const { isAuthenticated } = useAuth();
    const { state } = useLocation();
    const { mutate: login, isPending, error } = useLogin();

    if (isAuthenticated) return <Navigate to={state?.from || '/'} replace />;

    return (
        <AuthLayout>
            <div className="flex justify-center pt-18 px-2 items-start xl:min-h-screen pb-18"
                style={{
                    background: 'linear-gradient(180deg, #BCBDF4 0%, #DADBFB 100%)',
                }}>
                <div className="max-w-7xl mx-auto w-full flex flex-col xl:flex-row items-center gap-12">

                    <div className="w-full xl:w-120 shrink-0 bg-white rounded-none shadow-md p-8">

                        <header className="flex flex-col mb-6">
                            <h1 className="text-dark-gray font-bold text-2xl lg:text-3xl mb-2">
                                Acesse sua Conta
                            </h1>
                            <p className="text-sm lg:text-base text-dark-gray-3">
                                Novo Cliente? Então registre-se{' '}
                                <Link
                                    to="/cadastrar"
                                    state={state}
                                    className="text-brand-primary! font-semibold hover:text-brand-tertiary! transition-colors duration-200 underline underline-offset-2"
                                >
                                    aqui
                                </Link>
                            </p>

                        </header>

                        <form className="flex flex-col gap-4" onSubmit={handleSubmit((data) => login(data))}>
                            <div className="flex flex-col gap-1">
                                <TextField
                                    name="email"
                                    label="Email *"
                                    type="email"
                                    placeholder="Insira seu email"
                                    autoComplete="email"
                                    register={register}
                                    error={errors.email}
                                    rules={{
                                        required: 'O email é obrigatório.',
                                        pattern: emailRule,
                                        setValueAs: (value) => value.trim().toLowerCase(),
                                    }}
                                />

                                <TextField
                                    name="senha"
                                    label="Senha *"
                                    type="password"
                                    placeholder="Insira sua senha"
                                    autoComplete="current-password"
                                    register={register}
                                    error={errors.senha}
                                    rules={{ required: 'A senha é obrigatória.' }}
                                />
                            </div>
                            {error && <p role="alert" className="text-sm text-error">{error.message}</p>}
                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full h-12 bg-brand-primary hover:bg-brand-tertiary text-white font-bold rounded-lg transition-colors duration-300 border-none cursor-pointer"
                            >
                                {isPending ? 'Entrando…' : 'Acessar Conta'}
                            </button>
                        </form>
                    </div>

                    <div className="hidden xl:grid grid-cols-2 flex-1 items-start">
                        <img
                            src={pexelsMelvin}
                            alt="Tênis"
                            className="w-full object-contain drop-shadow-xl"
                        />
                        <img
                            src={pexelsMelvin2}
                            alt="Tênis"
                            className="w-full object-contain drop-shadow-xl mt-54"
                        />
                    </div>

                </div>
            </div>
        </AuthLayout>
    );
}

export default LoginPage;

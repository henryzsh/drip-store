import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { FaGoogle, FaFacebookF } from 'react-icons/fa6';
import AuthLayout from '@/components/layouts/AuthLayout';
import { useLogin } from '@hooks/auth/useAuthActions';
import { useAuth } from '@context/AuthContext';
import Input from '@/components/form/Input';
import Field from '@/components/form/Field';
import pexelsMelvin from '@/assets/images/auth/pexels-melvin.png';
import pexelsMelvin2 from '@/assets/images/auth/pexels-melvin-2.png';

function LoginPage() {
    const { register, handleSubmit, formState: { errors } } = useForm();
    const navigate = useNavigate();
    const { login } = useAuth();
    const { mutateAsync: loginRequest } = useLogin();

    const onSubmit = async (data) => {
        console.log('dados do login:', data)
        try {
            const response = await loginRequest(data);
            login(response.user);
            navigate('/');
        } catch (error) {
            alert(error.message);
        }
    }

    return (
        <AuthLayout>
            <main className="flex justify-center pt-18 px-2 items-start xl:min-h-screen pb-18"
                style={{
                    background: 'linear-gradient(180deg, #BCBDF4 0%, #DADBFB 100%)',
                }}>
                <div className="max-w-7xl mx-auto w-full flex flex-col xl:flex-row items-center gap-12">

                    <div className="w-full xl:w-120 shrink-0 bg-white rounded-none shadow-md p-8">

                        <header className="flex flex-col mb-6">
                            <h2 className="text-dark-gray font-bold text-2xl lg:text-3xl mb-2">
                                Acesse sua Conta
                            </h2>
                            <p className="text-sm lg:text-base text-dark-gray-3">
                                Novo Cliente? Então registre-se{' '}
                                <Link
                                    to="/cadastrar"
                                    className="text-brand-primary! font-semibold hover:text-brand-tertiary! transition-colors duration-200 underline underline-offset-2"
                                >
                                    aqui
                                </Link>
                            </p>

                        </header>

                        <form className="flex flex-col gap-4" onSubmit={handleSubmit(onSubmit)}>
                            <div className="flex flex-col gap-1">
                                <Field
                                    label="Email *"
                                    htmlFor="email"
                                    error={errors.email?.message}
                                >
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Insira seu email"
                                        autoComplete="email"
                                        {...register('email', {
                                            required: 'O email é obrigatório.',
                                            pattern: {
                                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                                message: 'O email é inválido.',
                                            },
                                            setValueAs: (v) => v.trim().toLowerCase(),
                                        })}
                                    />
                                </Field>

                                <Field
                                    label="Senha *"
                                    htmlFor="senha"
                                    error={errors.senha?.message}
                                >
                                    <Input
                                        id="senha"
                                        type="password"
                                        placeholder="Insira sua senha"
                                        autoComplete="current-password"
                                        {...register('senha', {
                                            required: 'A senha é obrigatória.',
                                            minLength: {
                                                value: 8,
                                                message: 'A senha deve ter no mínimo 8 caracteres.',
                                            },
                                        })}
                                    />
                                </Field>
                            </div>
                            <p className="text-sm text-dark-gray-3">
                                No primeiro acesso, utilize seu CPF sem pontos e traços como senha.
                            </p>
                            <button
                                type="submit"
                                className="w-full h-12 bg-brand-primary hover:bg-brand-tertiary text-white font-bold rounded-lg transition-colors duration-300 border-none cursor-pointer"
                            >
                                Acessar Conta
                            </button>
                        </form>

                        <div className="w-full mt-6">
                            <div className="flex items-center gap-3 mb-4">
                                <hr className="flex-1 border-light-gray-2" />
                                <span className="text-sm text-light-gray">Ou faça login com</span>
                                <hr className="flex-1 border-light-gray-2" />
                            </div>

                            <div className="flex gap-3 justify-center">
                                <button className="flex items-center gap-2 px-5 py-2 border border-light-gray-2 rounded-lg text-sm font-medium text-dark-gray-2 hover:border-brand-primary hover:text-brand-primary transition-colors duration-200 cursor-pointer bg-white">
                                    <FaGoogle size={18} />
                                    Google
                                </button>
                                <button className="flex items-center gap-2 px-5 py-2 border border-light-gray-2 rounded-lg text-sm font-medium text-dark-gray-2 hover:border-brand-primary hover:text-brand-primary transition-colors duration-200 cursor-pointer bg-white">
                                    <FaFacebookF size={18} />
                                    Facebook
                                </button>
                            </div>
                        </div>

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
            </main>
        </AuthLayout>
    );
}

export default LoginPage;
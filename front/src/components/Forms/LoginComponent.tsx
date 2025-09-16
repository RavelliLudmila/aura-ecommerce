'use client';

import { useAuth } from '@/context/AuthContext';
import type { IUserLogin } from '@/types';
import { login } from '@/utils/auth.helper';
import { loginValidate } from '@/utils/validate';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import { useRouter } from 'next/navigation';

const LoginComponent = () => {
    const { setUserData } = useAuth();
    const initialValues: IUserLogin = {
        email: '',
        password: '',
    };

    const router = useRouter();

    const handleSubmit = async (values: IUserLogin) => {
        const response = await login(values);
        const { token, user } = response;
        setUserData({ token, user });
        router.push('/');
    };

    return (
        <Formik
            initialValues={initialValues}
            validate={loginValidate}
            onSubmit={(values) => {
                handleSubmit(values);
            }}
        >
            {({ errors, touched }) => (
                <Form className="space-y-6">
                    <div>
                        <label htmlFor="email" className="block text-sm font-sans font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Email
                        </label>
                        <Field
                            type="email"
                            id="email"
                            name="email"
                            placeholder="example@email.com"
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent dark:bg-neutral-700 dark:text-neutral-50 font-sans transition-all duration-200 ${
                                errors.email && touched.email
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                            }`}
                        />
                        <ErrorMessage name="email" component="div" className="mt-1 text-sm text-red-600 dark:text-red-400" />
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-sans font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Contraseña
                        </label>
                        <Field
                            type="password"
                            id="password"
                            name="password"
                            placeholder="••••••••"
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent dark:bg-neutral-700 dark:text-neutral-50 font-sans transition-all duration-200 ${
                                errors.password && touched.password
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                            }`}
                        />
                        <ErrorMessage name="password" component="div" className="mt-1 text-sm text-red-600 dark:text-red-400" />
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <Field
                                type="checkbox"
                                id="rememberMe"
                                name="rememberMe"
                                className="h-4 w-4 text-rose-600 focus:ring-rose-500 border-neutral-300 rounded"
                            />
                            <label htmlFor="rememberMe" className="ml-3 block text-sm font-sans text-neutral-700 dark:text-neutral-300">
                                Recordarme
                            </label>
                        </div>
                        <div className="text-sm">
                            <a
                                href="#"
                                className="font-sans font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition-colors"
                            >
                                ¿Olvidaste tu contraseña?
                            </a>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={Object.keys(errors).length > 0}
                        className="w-full bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 disabled:from-neutral-400 disabled:to-neutral-500 text-white font-sans font-medium py-4 px-4 rounded-xl transition-all duration-200 tracking-wide disabled:cursor-not-allowed transform hover:scale-[1.02] disabled:hover:scale-100"
                    >
                        Iniciar Sesión
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default LoginComponent;

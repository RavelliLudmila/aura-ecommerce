'use client';

import type { IUserRegister } from '@/types';
import { register } from '@/utils/auth.helper';
import { registerValidate } from '@/utils/validate';
import { ErrorMessage, Field, Form, Formik } from 'formik';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface IUserRegisterWithConfirm extends IUserRegister {
    confirmPassword: string;
}

const RegisterComponent = () => {
    const initialValues: IUserRegisterWithConfirm = {
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        address: '',
        phone: '',
    };

    const router = useRouter();

    return (
        <Formik
            initialValues={initialValues}
            validate={(values) => {
                const errors = registerValidate(values);
                return errors;
            }}
            onSubmit={async (values) => {
                const { confirmPassword, ...registerData } = values;
                await register(registerData);
                router.push('/Login');
            }}
        >
            {({ errors, touched }) => (
                <Form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-sans font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Nombre completo
                        </label>
                        <Field
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Tu nombre"
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent dark:bg-neutral-700 dark:text-neutral-50 font-sans transition-all duration-200 ${
                                errors.name && touched.name
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                            }`}
                        />
                        <ErrorMessage name="name" component="div" className="mt-1 text-sm text-red-600 dark:text-red-400" />
                    </div>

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

                    <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-sans font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Confirmar contraseña
                        </label>
                        <Field
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            placeholder="••••••••"
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent dark:bg-neutral-700 dark:text-neutral-50 font-sans transition-all duration-200 ${
                                (errors as any).confirmPassword && touched.confirmPassword
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                            }`}
                        />
                        <ErrorMessage name="confirmPassword" component="div" className="mt-1 text-sm text-red-600 dark:text-red-400" />
                    </div>

                    <div>
                        <label htmlFor="address" className="block text-sm font-sans font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Dirección
                        </label>
                        <Field
                            type="text"
                            id="address"
                            name="address"
                            placeholder="Tu dirección"
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent dark:bg-neutral-700 dark:text-neutral-50 font-sans transition-all duration-200 ${
                                errors.address && touched.address
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                            }`}
                        />
                        <ErrorMessage name="address" component="div" className="mt-1 text-sm text-red-600 dark:text-red-400" />
                    </div>

                    <div>
                        <label htmlFor="phone" className="block text-sm font-sans font-medium text-neutral-700 dark:text-neutral-300 mb-2">
                            Teléfono
                        </label>
                        <Field
                            type="text"
                            id="phone"
                            name="phone"
                            placeholder="Tu teléfono"
                            className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-rose-500 focus:border-transparent dark:bg-neutral-700 dark:text-neutral-50 font-sans transition-all duration-200 ${
                                errors.phone && touched.phone
                                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                                    : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                            }`}
                        />
                        <ErrorMessage name="phone" component="div" className="mt-1 text-sm text-red-600 dark:text-red-400" />
                    </div>

                    <div className="mt-8 text-left">
                        <Link
                            href="/Terminos"
                            className="font-sans font-medium text-red-800 hover:text-red-700 dark:text-rose-200 dark:hover:text-rose-300"
                        >
                            Términos y condiciones
                        </Link>
                    </div>

                    <button
                        type="submit"
                        disabled={Object.keys(errors).length > 0}
                        className="w-full bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 disabled:from-neutral-400 disabled:to-neutral-500 text-white font-sans font-medium py-4 px-4 rounded-xl transition-all duration-200 tracking-wide disabled:cursor-not-allowed transform hover:scale-[1.02] disabled:hover:scale-100"
                    >
                        Registrarse
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default RegisterComponent;

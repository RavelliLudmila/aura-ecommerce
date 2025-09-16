import RegisterComponent from '@/components/Forms/RegisterComponent';
import Link from 'next/link';

const Register = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex-grow flex items-center justify-center px-4 py-12">
                <div className="max-w-md w-full bg-white dark:bg-neutral-800 rounded-2xl shadow-xl border border-neutral-200 dark:border-neutral-700 p-8 sm:p-10">
                    <div className="text-center mb-8">
                        <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z"
                                />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-serif text-neutral-900 dark:text-neutral-50 mb-3 italic">Crear Cuenta</h1>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300">Únete a la comunidad Aura</p>
                    </div>
                    <RegisterComponent />
                    <div className="mt-8 text-center">
                        <p className="font-sans text-neutral-600 dark:text-stone-300">
                            ¿Ya tienes una cuenta?{' '}
                            <Link
                                href="/Login"
                                className="font-sans font-medium text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 transition-colors"
                            >
                                Inicia sesión aquí
                            </Link>
                        </p>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Register;

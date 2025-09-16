'use client';

import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';

export default function Landing() {
    const { userData } = useAuth();
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex flex-col flex-grow justify-center items-center px-4 py-8 sm:py-12">
                <section className="text-center max-w-6xl mx-auto mb-16">
                    <header className="mb-12">
                        <div className="flex flex-col sm:flex-row items-center justify-center mb-8">
                            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-neutral-950 dark:text-neutral-50 mb-6 sm:mb-0 tracking-tight leading-tight">
                                Bienvenida a
                            </h1>
                            <div className="block dark:hidden ml-0 sm:ml-6">
                                <Image src="img/LogoLight.svg" alt="Logo Aura" width={120} height={120} className="sm:w-[150px] sm:h-[150px]" />
                            </div>
                            <div className="hidden dark:block ml-0 sm:ml-6">
                                <Image src="img/LogoDark.svg" alt="Logo Aura" width={120} height={120} className="sm:w-[150px] sm:h-[150px]" />
                            </div>
                        </div>
                        <p className="text-lg sm:text-xl md:text-2xl font-sans text-neutral-600 dark:text-stone-300 max-w-4xl mx-auto leading-relaxed font-light px-4">
                            Descubrí la elegancia deportiva que empodera tu día a día.
                        </p>
                    </header>
                    {!userData?.token && (
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12 px-4">
                            <Link
                                href="/Register"
                                className="w-full sm:w-auto bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-sans font-medium py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                            >
                                Regístrate
                            </Link>
                            <Link
                                href="/Login"
                                className="w-full sm:w-auto bg-transparent border-2 border-rose-600 text-rose-600 hover:bg-rose-600 hover:text-white dark:text-rose-400 dark:border-rose-400 dark:hover:bg-rose-400 dark:hover:text-white font-sans font-medium py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105"
                            >
                                Inicia sesión
                            </Link>
                        </div>
                    )}
                </section>

                <section className="w-full max-w-7xl mx-auto px-4">
                    <header className="text-center mb-16">
                        <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif text-neutral-900 dark:text-neutral-50 mb-4 italic">
                            ¿Por qué elegir Aura?
                        </h2>
                    </header>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                        <div className="bg-white dark:bg-neutral-800 p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-neutral-200 dark:border-neutral-700">
                            <div className="text-rose-600 dark:text-rose-400 mb-6">
                                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mx-auto">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-serif text-neutral-950 dark:text-neutral-50 mb-4 text-center italic">
                                Calidad Premium
                            </h3>
                            <p className="text-neutral-600 dark:text-stone-300 text-center leading-relaxed font-sans">
                                Materiales seleccionados para máxima comodidad.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-neutral-800 p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-neutral-200 dark:border-neutral-700">
                            <div className="text-rose-600 dark:text-rose-400 mb-6">
                                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mx-auto">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-serif text-neutral-950 dark:text-neutral-50 mb-4 text-center italic">
                                Estilo Atemporal
                            </h3>
                            <p className="text-neutral-600 dark:text-stone-300 text-center leading-relaxed font-sans">
                                Diseños sobrios que trascienden temporadas.
                            </p>
                        </div>
                        <div className="bg-white dark:bg-neutral-800 p-8 lg:p-10 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-neutral-200 dark:border-neutral-700">
                            <div className="text-rose-600 dark:text-rose-400 mb-6">
                                <div className="w-16 h-16 bg-rose-100 dark:bg-rose-900/30 rounded-2xl flex items-center justify-center mx-auto">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M8 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM15 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" />
                                        <path d="M3 4a1 1 0 00-1 1v10a1 1 0 001 1h1.05a2.5 2.5 0 014.9 0H10a1 1 0 001-1V5a1 1 0 00-1-1H3zM14 7a1 1 0 00-1 1v6.05A2.5 2.5 0 0115.95 16H17a1 1 0 001-1V8a1 1 0 00-1-1h-3z" />
                                    </svg>
                                </div>
                            </div>
                            <h3 className="text-xl sm:text-2xl font-serif text-neutral-950 dark:text-neutral-50 mb-4 text-center italic">
                                Envío Exprés
                            </h3>
                            <p className="text-neutral-600 dark:text-stone-300 text-center leading-relaxed font-sans">
                                Recibí tu pedido en tiempo récord.
                            </p>
                        </div>
                    </div>
                </section>
            </main>
        </div>
    );
}

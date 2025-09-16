'use client';

import { useAuth } from '@/context/AuthContext';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import Search from './Search';
import ThemeSwitch from '../ThemeSwitch/ThemeSwitch';
import MobileNav from './MobileNav';

const Navbar = () => {
    const { userData } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <>
            <nav className="w-full bg-white dark:bg-neutral-900 shadow-lg border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-30">
                <div className="mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <button
                            onClick={toggleMobileMenu}
                            className="lg:hidden p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                strokeWidth="1.5"
                                stroke="currentColor"
                                className="w-6 h-6 text-neutral-700 dark:text-neutral-300"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                            </svg>
                        </button>

                        <Link href="/" className="flex-shrink-0">
                            <div className="block dark:hidden">
                                <Image src="img/LogoLight.svg" alt="Logo Aura" width={70} height={70} />
                            </div>
                            <div className="hidden dark:block">
                                <Image src="img/LogoDark.svg" alt="Logo Aura" width={70} height={70} />
                            </div>
                        </Link>

                        <div className="hidden lg:flex items-center">
                            <ul className="flex space-x-8">
                                <li>
                                    <Link
                                        href="/Products"
                                        className="text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors duration-200 relative group"
                                    >
                                        Productos
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-600 transition-all duration-200 group-hover:w-full"></span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/Contact"
                                        className="text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors duration-200 relative group"
                                    >
                                        Contacto
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-600 transition-all duration-200 group-hover:w-full"></span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/SobreNosotras"
                                        className="text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors duration-200 relative group"
                                    >
                                        Sobre nosotras
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-600 transition-all duration-200 group-hover:w-full"></span>
                                    </Link>
                                </li>
                                <li>
                                    <Link
                                        href="/Terminos"
                                        className="text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 font-medium transition-colors duration-200 relative group"
                                    >
                                        Términos
                                        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-rose-600 transition-all duration-200 group-hover:w-full"></span>
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div className="flex items-center space-x-3">
                            <div className="flex max-w-md mx-4 lg:block">
                                <Search />
                            </div>
                            {userData?.token ? (
                                <>
                                    <Link
                                        href="/Cart"
                                        className="hidden sm:flex p-2 text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-neutral-800 rounded-lg transition-all duration-200"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.5"
                                                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                                            />
                                        </svg>
                                    </Link>
                                    <Link
                                        href="/Dashboard"
                                        className="hidden sm:flex p-2 text-neutral-700 dark:text-neutral-300 hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-neutral-800 rounded-lg transition-all duration-200"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth="1.5"
                                                d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                                            />
                                        </svg>
                                    </Link>
                                </>
                            ) : (
                                <div className="hidden sm:flex items-center space-x-3">
                                    <Link
                                        href="/Register"
                                        className="px-4 py-2 text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 font-medium transition-colors duration-200"
                                    >
                                        Registrarse
                                    </Link>
                                    <Link
                                        href="/Login"
                                        className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors duration-200 font-medium"
                                    >
                                        Iniciar sesión
                                    </Link>
                                </div>
                            )}
                            <ThemeSwitch />
                        </div>
                    </div>
                </div>
            </nav>

            <MobileNav isOpen={isMobileMenuOpen} onClose={() => setIsMobileMenuOpen(false)} />
        </>
    );
};

export default Navbar;

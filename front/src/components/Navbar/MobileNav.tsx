'use client';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Search from './Search';

interface MobileNavProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
    const { userData } = useAuth();

    const navLinks = [
        { href: '/Products', label: 'Productos' },
        { href: '/Contact', label: 'Contacto' },
        { href: '/SobreNosotras', label: 'Sobre nosotras' },
        { href: '/Terminos', label: 'Términos y condiciones' },
    ];

    return (
        <>
            <div
                className={`fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity duration-300 lg:hidden ${
                    isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                }`}
                onClick={onClose}
            />

            <div
                className={`fixed top-0 left-0 h-full w-80 bg-white dark:bg-neutral-900 shadow-xl z-50 transform transition-transform duration-300 ease-in-out lg:hidden ${
                    isOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="flex flex-col h-full">
                    <div className="flex items-center justify-between p-6 border-b border-neutral-200 dark:border-neutral-700">
                        <h2 className="text-xl font-serif text-neutral-900 dark:text-neutral-50 italic">Menú</h2>
                        <button onClick={onClose} className="p-2 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                            <svg className="w-6 h-6 text-neutral-600 dark:text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>

                    <nav className="flex-1 px-6 py-4">
                        <ul className="space-y-2">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        onClick={onClose}
                                        className="block px-4 py-3 text-neutral-700 dark:text-neutral-300 hover:bg-rose-50 dark:hover:bg-neutral-800 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg transition-colors font-medium"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                        <Search />
                    </nav>

                    <div className="p-6 border-t border-neutral-200 dark:border-neutral-700">
                        {userData?.token ? (
                            <div className="space-y-3">
                                <Link
                                    href="/Cart"
                                    onClick={onClose}
                                    className="flex items-center space-x-3 px-4 py-3 text-neutral-700 dark:text-neutral-300 hover:bg-rose-50 dark:hover:bg-neutral-800 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                                        />
                                    </svg>
                                    <span>Carrito</span>
                                </Link>
                                <Link
                                    href="/Dashboard"
                                    onClick={onClose}
                                    className="flex items-center space-x-3 px-4 py-3 text-neutral-700 dark:text-neutral-300 hover:bg-rose-50 dark:hover:bg-neutral-800 hover:text-rose-600 dark:hover:text-rose-400 rounded-lg transition-colors"
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
                                        />
                                    </svg>
                                    <span>Mi Perfil</span>
                                </Link>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <Link
                                    href="/Register"
                                    onClick={onClose}
                                    className="block w-full text-center px-4 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-lg transition-colors font-medium"
                                >
                                    Registrarse
                                </Link>
                                <Link
                                    href="/Login"
                                    onClick={onClose}
                                    className="block w-full text-center px-4 py-3 border border-rose-600 text-rose-600 hover:bg-rose-50 dark:hover:bg-neutral-800 rounded-lg transition-colors font-medium"
                                >
                                    Iniciar sesión
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

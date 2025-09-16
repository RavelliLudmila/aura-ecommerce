import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-gradient-to-r from-neutral-100 to-neutral-200 dark:from-neutral-900 dark:to-neutral-800 py-12 mt-auto border-t border-neutral-200 dark:border-neutral-700">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    <div className="text-center md:text-left">
                        <p className="text-neutral-700 dark:text-neutral-300 text-sm font-medium">© 2025 Aura. Todos los derechos reservados.</p>
                        <div className="flex space-x-4 mt-4 sm:mb-0 text-xs text-neutral-500 dark:text-neutral-400">
                            <Link href="/Terminos" className="hover:text-rose-500 transition-colors">
                                Términos y Condiciones
                            </Link>
                        </div>
                    </div>

                    <Link href="/" className="flex justify-center">
                        <div className="text-2xl font-serif italic text-neutral-800 dark:text-neutral-200">Aura</div>
                    </Link>

                    <div className="flex justify-center md:justify-end space-x-6">
                        <Link
                            href="https://www.instagram.com"
                            className="group p-3 bg-white dark:bg-neutral-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <svg
                                className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-pink-500 transition-colors"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M7.75 2h8.5C19.55 2 22 4.45 22 7.75v8.5C22 19.55 19.55 22 16.25 22h-8.5C4.45 22 2 19.55 2 16.25v-8.5C2 4.45 4.45 2 7.75 2zm0 1.5C5.4 3.5 3.5 5.4 3.5 7.75v8.5c0 2.35 1.9 4.25 4.25 4.25h8.5c2.35 0 4.25-1.9 4.25-4.25v-8.5c0-2.35-1.9-4.25-4.25-4.25h-8.5z" />
                                <circle cx="12" cy="12" r="3.5" />
                                <circle cx="17.5" cy="6.5" r="1.5" />
                            </svg>
                        </Link>

                        <Link
                            href="https://www.facebook.com"
                            className="group p-3 bg-white dark:bg-neutral-800 rounded-full shadow-md hover:shadow-lg transition-all duration-300 hover:scale-110"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Facebook"
                        >
                            <svg
                                className="w-5 h-5 text-neutral-600 dark:text-neutral-400 group-hover:text-blue-500 transition-colors"
                                fill="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.99 3.66 9.12 8.44 9.88v-6.99h-2.54v-2.89h2.54V9.91c0-2.51 1.49-3.89 3.77-3.89 1.09 0 2.23.20 2.23.20v2.45h-1.25c-1.23 0-1.62.77-1.62 1.56v1.88h2.75l-.44 2.89h-2.31v6.99C18.34 21.12 22 16.99 22 12z" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

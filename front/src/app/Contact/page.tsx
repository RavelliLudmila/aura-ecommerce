const Contact = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Contáctanos</h1>
                </div>

                <div className="bg-neutral-300 dark:bg-neutral-800 rounded-sm shadow-sm p-10">
                    <div className="grid md:grid-cols-2 gap-12">
                        <div>
                            <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-8 italic">Información de Contacto</h2>
                            <div className="space-y-6">
                                <div className="flex items-center space-x-4">
                                    <svg className="w-6 h-6 text-rose-500 dark:text-rose-300" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                        <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                    </svg>
                                    <span className="font-sans text-neutral-600 dark:text-stone-300">contacto@aura.com</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <svg className="w-6 h-6 text-rose-500 dark:text-rose-300" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                    <span className="font-sans text-neutral-600 dark:text-stone-300">Santa Fe, Argentina</span>
                                </div>
                                <div className="flex items-center space-x-4">
                                    <svg className="w-6 h-6 text-rose-500 dark:text-rose-300" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                    </svg>
                                    <span className="font-sans text-neutral-600 dark:text-stone-300">+54 9 12 3456-7890</span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-8 italic">Horarios de Atención</h2>
                            <div className="space-y-3 font-sans text-neutral-600 dark:text-stone-300">
                                <p>
                                    <span className="font-medium">Lunes a Viernes:</span> 9:00 - 18:00
                                </p>
                                <p>
                                    <span className="font-medium">Sábados:</span> 10:00 - 16:00
                                </p>
                                <p>
                                    <span className="font-medium">Domingos:</span> Cerrado
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Contact;

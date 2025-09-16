const SobreNosotras = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
                <header className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Sobre nosotras</h1>
                    <p className="text-lg font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                        Conoce la historia detrás de Aura y nuestra pasión por la elegancia deportiva
                    </p>
                </header>

                <div className="space-y-12">
                    <section className="bg-neutral-200 dark:bg-neutral-800 rounded-sm shadow-sm p-10">
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Nuestra historia</h2>
                        <div className="space-y-6 font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            <p>
                                Aura nació en 2023 de la mano de dos amigas—María y Valentina—que compartían tanto la pasión por el deporte de alto
                                rendimiento como el gusto por la elegancia atemporal. Tras años buscando ropa deportiva que combinara funcionalidad
                                con un estilo sobrio "old money", decidieron crear una marca que ofreciera lo mejor de ambos mundos.
                            </p>
                            <p>
                                Empezaron diseñando sus primeras prototipos en un pequeño taller en Córdoba. Allí, probaron distintos cortes, tejidos
                                y detalles como costuras invisibles y mallas estratégicas. Cada pieza pasaba por pruebas de entrenamiento real: desde
                                clases de spinning hasta sesiones de yoga al aire libre. El resultado fue una colección inicial de 12 prendas premium
                                que se agotó en menos de una semana.
                            </p>
                        </div>
                    </section>

                    <section className="bg-neutral-100 dark:bg-neutral-800 rounded-sm shadow-sm p-10">
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Nuestra misión</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed mb-6">
                            Creemos que la ropa deportiva puede ser mucho más que una prenda de entrenamiento; es una extensión de tu estilo de vida.
                            Por eso, en Aura nos enfocamos en:
                        </p>
                        <ul className="space-y-3 font-sans text-neutral-600 dark:text-stone-300">
                            <li className="flex items-start space-x-3">
                                <span className="text-rose-800 dark:text-rose-300 mt-1 text-lg">•</span>
                                <span>Materiales sostenibles de alta calidad.</span>
                            </li>
                            <li className="flex items-start space-x-3">
                                <span className="text-rose-800 dark:text-rose-300 mt-1 text-lg">•</span>
                                <span>Diseños que perduren más allá de las tendencias.</span>
                            </li>
                            <li className="flex items-start space-x-3">
                                <span className="text-rose-800 dark:text-rose-300 mt-1 text-lg">•</span>
                                <span>Ajuste perfecto que inspire confianza y libertad de movimiento.</span>
                            </li>
                        </ul>
                    </section>

                    <section className="bg-neutral-100 dark:bg-neutral-800 rounded-sm shadow-sm p-10">
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">¿Por qué "Aura"?</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            El nombre "Aura" representa esa energía sutil que rodea a cada persona: la combinación de fuerza, elegancia y
                            autenticidad. Queremos que quienes usen nuestras prendas se sientan empoderadas, cómodas y fieles a su esencia, tanto en
                            el gimnasio como en su día a día.
                        </p>
                    </section>

                    <section className="bg-neutral-100 dark:bg-neutral-800 rounded-sm shadow-sm p-10">
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Nuestro compromiso</h2>
                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="bg-neutral-200 dark:bg-rose-900 w-16 h-16 rounded-sm flex items-center justify-center mx-auto mb-4">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="w-8 h-8 text-rose-500 dark:text-neutral-50"
                                    >
                                        <path d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z" />
                                        <path d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z" />
                                    </svg>
                                </div>
                                <p className="font-sans text-neutral-600 dark:text-stone-300 text-sm leading-relaxed">
                                    Producir localmente para apoyar a talleres de Argentina.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="bg-neutral-200 dark:bg-rose-900 w-16 h-16 rounded-sm flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-rose-500 dark:text-neutral-50" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <p className="font-sans text-neutral-600 dark:text-stone-300 text-sm leading-relaxed">
                                    Empaque eco-friendly y 100% reciclable.
                                </p>
                            </div>
                            <div className="text-center">
                                <div className="bg-neutral-200 dark:bg-rose-900 w-16 h-16 rounded-sm flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8 text-rose-500 dark:text-neutral-50" fill="currentColor" viewBox="0 0 20 20">
                                        <path
                                            fillRule="evenodd"
                                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                                            clipRule="evenodd"
                                        />
                                    </svg>
                                </div>
                                <p className="font-sans text-neutral-600 dark:text-stone-300 text-sm leading-relaxed">
                                    Transparencia en cada etapa: desde la materia prima hasta la entrega final.
                                </p>
                            </div>
                        </div>
                    </section>

                    <footer className="bg-neutral-200 dark:bg-rose-900 rounded-sm p-10 text-center">
                        <p className="text-lg font-serif font-medium text-rose-600 dark:text-neutral-50 italic">
                            Gracias por ser parte de Aura. Juntas, redefinimos la elegancia en el deporte.
                        </p>
                    </footer>
                </div>
            </main>
        </div>
    );
};

export default SobreNosotras;

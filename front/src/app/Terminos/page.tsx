const Terminos = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex-grow max-w-4xl mx-auto px-4 py-16">
                <header className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Términos y Condiciones</h1>
                    <p className="text-lg font-sans font-light text-neutral-600 dark:text-stone-300">Lee nuestros términos y condiciones de uso</p>
                </header>

                <div className="bg-neutral-200 dark:bg-neutral-800 rounded-sm shadow-sm p-10 space-y-10">
                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">1. Introducción</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            Bienvenida a Aura. Estos Términos y Condiciones regulan el uso de nuestro sitio web y los servicios que ofrecemos. Al
                            acceder o utilizar Aura, aceptas cumplir con estas reglas.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">2. Registro y Cuenta de Usuario</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            Para acceder a ciertas funciones (como Favoritos o Checkout), deberás crear una cuenta. Eres responsable de mantener la
                            confidencialidad de tus credenciales y de cualquier actividad que ocurra bajo tu cuenta.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">3. Compras y Pagos</h2>
                        <div className="space-y-6 font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            <p>
                                Todas las compras están sujetas a disponibilidad de stock. Aura se reserva el derecho de cancelar o rechazar cualquier
                                pedido por razones de inventario, errores de precio o fraude sospechoso.
                            </p>
                            <p>
                                Los precios se muestran en moneda local e incluyen impuestos cuando corresponda. Los métodos de pago aceptados se
                                listan en el checkout.
                            </p>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">4. Envíos y Devoluciones</h2>
                        <div className="space-y-4">
                            <div className="bg-neutral-50 dark:bg-neutral-700 p-6 rounded-sm">
                                <h3 className="font-serif font-medium text-neutral-900 dark:text-neutral-50 mb-3 italic">Envíos:</h3>
                                <p className="font-sans font-light text-neutral-600 dark:text-stone-300">
                                    Procesamos los pedidos dentro de 1–2 días hábiles. Los tiempos de entrega varían según la ubicación.
                                </p>
                            </div>
                            <div className="bg-neutral-50 dark:bg-neutral-700 p-6 rounded-sm">
                                <h3 className="font-serif font-medium text-neutral-900 dark:text-neutral-50 mb-3 italic">Devoluciones:</h3>
                                <p className="font-sans font-light text-neutral-600 dark:text-stone-300">
                                    Podrás devolver productos en un plazo de 14 días calendario desde la recepción, siempre que estén sin uso y con
                                    sus etiquetas originales.
                                </p>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">5. Propiedad Intelectual</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            Todo el contenido del sitio (textos, imágenes, logos) es propiedad de Aura o sus licenciantes. Está prohibida la
                            reproducción total o parcial sin autorización.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">6. Responsabilidad</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            En la máxima medida permitida por la ley, Aura no será responsable por daños indirectos, accidentales o consecuentes
                            derivados del uso de nuestros servicios.
                        </p>
                    </section>

                    <section>
                        <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">7. Modificaciones a los Términos</h2>
                        <p className="font-sans font-light text-neutral-600 dark:text-stone-300 leading-relaxed">
                            Podemos actualizar estos Términos en cualquier momento. Publicaremos la última versión con su fecha de actualización. Tu
                            uso continuo del sitio implica la aceptación de los cambios.
                        </p>
                    </section>
                </div>

                <div className="mt-12 text-center font-sans text-neutral-600 dark:text-stone-300">
                    <p className="mb-2">Última actualización: 1 de julio de 2025</p>
                </div>
            </main>
        </div>
    );
};

export default Terminos;

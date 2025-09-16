import CardList from '@/components/Cards/CardList';

const ProductPage = () => {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex-grow">
                <div className="max-w-7xl mx-auto py-12">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl md:text-5xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Nuestros Productos</h1>
                        <p className="text-lg font-sans font-light text-neutral-600 dark:text-stone-300 max-w-2xl mx-auto leading-relaxed">
                            Descubre nuestra colección de ropa deportiva premium diseñada para empoderar tu estilo de vida activo.
                        </p>
                    </div>
                    <CardList />
                </div>
            </main>
        </div>
    );
};

export default ProductPage;

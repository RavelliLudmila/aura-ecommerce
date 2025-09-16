import Card from '@/components/Cards/Card';
import { getProductsByName } from '@/utils/products.helper';

const ProductSearch = async ({ params }: { params: Promise<{ productName: string }> }) => {
    const { productName } = await params;
    const searchProducts = await getProductsByName(productName);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 p-4 sm:p-6 min-h-screen flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            {searchProducts.length ? (
                searchProducts.map((product) => {
                    return <Card {...product} key={product.id} />;
                })
            ) : (
                <div>Productos no encontrados</div>
            )}
        </div>
    );
};

export default ProductSearch;

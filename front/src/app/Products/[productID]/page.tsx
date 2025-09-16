import CardDetails from '@/components/Cards/CardDetails';
import { getProductsById } from '@/utils/products.helper';

const ProductId = async ({ params }: { params: Promise<{ productID: string }> }) => {
    const { productID } = await params;
    const product = await getProductsById(productID);

    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <CardDetails {...product} />
        </div>
    );
};

export default ProductId;

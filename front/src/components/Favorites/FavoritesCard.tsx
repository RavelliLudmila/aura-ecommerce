import Image from 'next/image';
import { IProduct } from '@/types';

interface FavoriteCardProps {
    product: IProduct;
}

export function FavoriteCard({ product }: FavoriteCardProps) {
    return (
        <article>
            <figure>
                <Image src={product.image} alt={product.name} width={300} height={300} />
                <figcaption>{product.name}</figcaption>
            </figure>
            <p>${product.price}</p>
        </article>
    );
}

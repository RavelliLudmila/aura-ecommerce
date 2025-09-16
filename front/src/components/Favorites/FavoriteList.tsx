import productsMockup from '@/utils/productsMockup';
import { FavoriteCard } from './FavoritesCard';

const FavoritesList = () => {
    const favorites = productsMockup.slice(0, 6);

    return (
        <>
            {favorites.map((product) => (
                <FavoriteCard key={product.id} product={product} />
            ))}
        </>
    );
};

export default FavoritesList;

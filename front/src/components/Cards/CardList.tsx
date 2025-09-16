//import productsMockup from '@/utils/productsMockup';
'use client';

import { getProducts } from '@/utils/products.helper';
import Card from './Card';
import { useEffect, useState } from 'react';
import type { IProduct } from '@/types';
import Filter from '../Filter';

const CardList = () => {
    const [products, setProducts] = useState<IProduct[]>([]);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchInitialProducts = async () => {
            try {
                const initialProducts = await getProducts();
                setProducts(initialProducts);
                setError(null);
            } catch (error) {
                setError('Error al cargar los productos');
            }
        };

        fetchInitialProducts();
    }, []);

    const handleFilterChange = (filteredProducts: IProduct[]) => {
        setProducts(filteredProducts);
    };

    return (
        <>
            <Filter onFilterChange={handleFilterChange} />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8 p-4 sm:p-6">
                {products.length > 0 ? (
                    products.map((product) => <Card {...product} key={product.id} />)
                ) : (
                    <div className="col-span-full text-center py-16 sm:py-20">
                        <div className="text-neutral-600 dark:text-neutral-400">
                            <div className="w-24 h-24 mx-auto mb-6 bg-neutral-200 dark:bg-neutral-700 rounded-full flex items-center justify-center">
                                <svg className="w-12 h-12 text-neutral-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={1.5}
                                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                                    />
                                </svg>
                            </div>
                            <p className="text-lg sm:text-xl font-serif italic mb-2">No se encontraron productos en esta categoría</p>
                            <p className="text-sm sm:text-base">Intenta seleccionar una categoría diferente</p>
                        </div>
                    </div>
                )}
            </div>
        </>
    );
};

export default CardList;

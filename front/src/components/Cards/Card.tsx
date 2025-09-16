'use client';

import type React from 'react';

import { useAuth } from '@/context/AuthContext';
import type { IProduct } from '@/types';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Swal from 'sweetalert2';

const Card: React.FC<IProduct> = ({ image, name, price, stock, id, description, categoryId }) => {
    const router = useRouter();
    const { userData } = useAuth();

    const handleAddToCart = () => {
        if (!userData?.token) {
            Swal.fire({
                title: 'Inicia sesión',
                text: 'Inicia sesión para comprar',
                icon: 'error',
            });
            router.push('/Login');
            return;
        }

        const cartKey = `cart_${userData.user.id}`;
        let cart: IProduct[] = [];
        try {
            const stored = localStorage.getItem(cartKey);
            const parsed = stored ? JSON.parse(stored) : [];
            cart = Array.isArray(parsed) ? parsed : [];
        } catch {
            cart = [];
        }

        const productExist = cart.some((item) => item.id === id);
        if (productExist) {
            Swal.fire({
                title: 'Producto añadido',
                text: 'Este producto ya existe en el carrito',
                icon: 'info',
            });
            return;
        }

        cart.push({ image, name, price, stock, id, description, categoryId });
        localStorage.setItem(cartKey, JSON.stringify(cart));
        Swal.fire({
            title: 'Añadido al carrito',
            text: 'Nuevo producto agregado al carrito',
            icon: 'success',
        });
    };
    return (
        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden border border-neutral-200 dark:border-neutral-700">
            <Link href={`Products/${id}`}>
                <div className="relative overflow-hidden">
                    <Image
                        src={image || '/placeholder.svg'}
                        alt={name}
                        width={300}
                        height={300}
                        className="w-full h-48 sm:h-56 md:h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                </div>
            </Link>

            <div className="p-4 sm:p-5 lg:p-6">
                <h3 className="text-lg font-serif text-neutral-900 dark:text-neutral-50 mb-3 line-clamp-2 group-hover:text-red-800 dark:group-hover:text-rose-200 transition-colors duration-200 italic">
                    {name}
                </h3>
                <div className="flex items-center justify-between mb-4">
                    <p className="text-2xl font-sans font-light text-red-800 dark:text-rose-200">${price}</p>
                </div>

                <button
                    className={`w-full py-3 px-4 rounded-xl font-sans font-medium transition-all duration-200 tracking-wide transform hover:scale-105 ${
                        stock > 0
                            ? 'bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white shadow-lg hover:shadow-xl'
                            : 'bg-neutral-300 dark:bg-neutral-600 text-neutral-600 dark:text-neutral-400 cursor-not-allowed'
                    }`}
                    disabled={stock === 0}
                    onClick={handleAddToCart}
                >
                    {stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
                </button>
            </div>
        </div>
    );
};

export default Card;

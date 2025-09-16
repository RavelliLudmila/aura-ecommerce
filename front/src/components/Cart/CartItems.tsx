'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { createOrder } from '@/utils/order.helper';
import { IProduct } from '@/types';
import Link from 'next/link';

const CartItems = () => {
    const { userData } = useAuth();
    const [cart, setCart] = useState<IProduct[]>([]);
    const [totalCart, setTotalCart] = useState<number>(0);

    useEffect(() => {
        const total = cart.reduce((acc, product) => acc + product.price, 0);
        setTotalCart(total);
    }, [cart]);

    const handleCheckout = async () => {
        if (userData?.user?.id) {
            const cartKey = `cart_${userData.user.id}`;
            const idProducts = cart?.map((product) => product.id);
            await createOrder(userData?.token, idProducts);
            localStorage.setItem(cartKey, '[]');
            setCart([]);
            setTotalCart(0);
        }
    };

    useEffect(() => {
        if (userData?.user?.id) {
            // Solo cargar carrito si hay usuario logueado
            const cartKey = `cart_${userData.user.id}`;
            const storedCart = JSON.parse(localStorage.getItem(cartKey) || '[]');
            setCart(storedCart);
        } else {
            // Si no hay usuario, limpiar carrito
            setCart([]);
        }
    }, [userData?.user?.id]); // Escuchar cambios en el ID del usuario

    const handleRemove = (id: number) => {
        if (userData?.user?.id) {
            const cartKey = `cart_${userData.user.id}`;
            const newCart = cart.filter((product) => product.id !== id);
            setCart(newCart);
            localStorage.setItem(cartKey, JSON.stringify(newCart));
            const newTotal = newCart.reduce((acc, product) => acc + product.price, 0);
            setTotalCart(newTotal);
        }
    };

    return (
        <div className="grid lg:grid-cols-3 gap-12">
            <section className="lg:col-span-2">
                <div className="bg-neutral-200 dark:bg-neutral-800 rounded-sm shadow-sm">
                    <ul className="divide-y divide-stone-300 dark:divide-neutral-700">
                        {cart.length === 0 ? (
                            <li className="p-6 text-neutral-600 dark:text-neutral-400">No hay productos en el carrito.</li>
                        ) : (
                            cart.map((product) => (
                                <li key={product.id} className="p-6">
                                    <div className="flex items-center space-x-4">
                                        <div className="flex-shrink-0">
                                            <Image
                                                src={product.image}
                                                alt={product.name}
                                                width={100}
                                                height={100}
                                                className="rounded-lg object-cover"
                                            />
                                        </div>
                                        <div className="flex-grow">
                                            <Link href={`Products/${product.id}`}>
                                                <h3 className="text-lg font-semibold text-neutral-800 dark:text-white mb-2">{product.name}</h3>
                                            </Link>
                                            <div className="text-sm text-neutral-600 dark:text-neutral-400 space-y-1">
                                                <p>
                                                    Descripción: <span className="font-medium">{product.description}</span>
                                                </p>
                                                <p>
                                                    Stock: <span className="font-medium">{product.stock}</span>
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col items-end space-y-2">
                                            <p className="text-xl font-bold text-rose-600 dark:text-rose-400">${product.price}</p>
                                            <button
                                                className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium transition-colors duration-200"
                                                onClick={() => handleRemove(product.id)}
                                            >
                                                Eliminar
                                            </button>
                                        </div>
                                    </div>
                                </li>
                            ))
                        )}
                    </ul>
                </div>
            </section>
            <section className="lg:col-span-1">
                <div className="bg-neutral-200 dark:bg-neutral-800 rounded-lg shadow-md p-6 sticky top-4">
                    <h2 className="text-xl font-bold text-neutral-800 dark:text-white mb-6">Resumen del pedido</h2>
                    <div className="space-y-4 mb-6">
                        {cart.length === 0 ? (
                            <div className="text-neutral-600 dark:text-neutral-400">El carrito está vacío.</div>
                        ) : (
                            cart.map((product) => (
                                <div key={product.id} className="flex justify-between text-neutral-600 dark:text-neutral-400">
                                    <span>{product.name}</span>
                                    <span>${product.price}</span>
                                </div>
                            ))
                        )}
                        <hr className="border-neutral-200 dark:border-neutral-700" />
                        <div className="flex justify-between text-lg font-bold text-neutral-800 dark:text-white">
                            <span>Total:</span>
                            <span>${totalCart}</span>
                        </div>
                    </div>
                    <button
                        className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
                        onClick={handleCheckout}
                        disabled={totalCart === 0}
                    >
                        Comprar
                    </button>
                </div>
            </section>
        </div>
    );
};

export default CartItems;

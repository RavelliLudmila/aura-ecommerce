'use client';

import type React from 'react';
import Image from 'next/image';
import type { IProduct } from '@/types';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Swal from 'sweetalert2';

const CardDetails: React.FC<IProduct> = ({ id, name, description, price, stock, image, categoryId }) => {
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

        const cartKey = `cart_${userData.user.id}`; // Carrito específico del usuario
        let cart: IProduct[] = [];
        try {
            const storose = localStorage.getItem(cartKey);
            const parsed = storose ? JSON.parse(storose) : [];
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

        cart.push({ id, name, description, price, stock, image, categoryId });
        localStorage.setItem(cartKey, JSON.stringify(cart));
        Swal.fire({
            title: 'Añadido al carrito',
            text: 'Nuevo producto agregado al carrito',
            icon: 'success',
        });
    };

    return (
        <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 bg-white dark:bg-neutral-800 rounded-2xl shadow-lg overflow-hidden">
                    <figure className="relative group">
                        <div className="aspect-square bg-neutral-100 dark:bg-neutral-700 overflow-hidden">
                            <Image
                                src={image || '/placeholder.svg'}
                                alt={name}
                                width={600}
                                height={600}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                priority
                            />
                        </div>

                        <div className="absolute top-4 left-4">
                            <span
                                className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                                    stock > 0
                                        ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
                                        : 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-200'
                                }`}
                            >
                                {stock > 0 ? `${stock} disponibles` : 'Sin stock'}
                            </span>
                        </div>

                        <div className="absolute top-4 right-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-neutral-100 text-neutral-800 dark:bg-neutral-700 dark:text-neutral-200">
                                #{id}
                            </span>
                        </div>
                    </figure>
                    <section className="p-6 lg:p-8 flex flex-col justify-between">
                        <div className="space-y-6">
                            <h1 className="text-3xl lg:text-4xl font-serif text-neutral-900 dark:text-neutral-50 mb-7 italic leading-tight">
                                {name}
                            </h1>

                            <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6">
                                <div className="flex items-baseline space-x-2">
                                    <span className="text-4xl font-light text-rose-600 dark:text-rose-200">${price.toLocaleString()}</span>
                                </div>
                            </div>

                            {description && (
                                <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6">
                                    <h3 className="text-lg font-serif text-neutral-900 dark:text-neutral-50 mb-3 italic">Descripción</h3>
                                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">{description}</p>
                                </div>
                            )}

                            <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6">
                                <h3 className="text-lg font-serif text-neutral-900 dark:text-neutral-50 mb-4 italic">Características</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span>Material premium</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span>Secado rápido</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span>Transpirable</span>
                                    </div>
                                    <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                        <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        <span>Resistente al desgaste</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="border-t border-neutral-200 dark:border-neutral-700 pt-6 mt-8">
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    disabled={stock === 0}
                                    onClick={handleAddToCart}
                                    className={`flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-lg font-medium transition-all duration-200 transform ${
                                        stock === 0
                                            ? 'bg-neutral-200 text-neutral-500 cursor-not-allowed dark:bg-neutral-700 dark:text-neutral-400'
                                            : 'bg-rose-500 hover:bg-rose-600 text-white shadow-lg hover:shadow-xl'
                                    }`}
                                >
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={1.5}
                                            d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
                                        />
                                    </svg>
                                    <span>{stock === 0 ? 'Sin stock' : 'Agregar al carrito'}</span>
                                </button>
                            </div>

                            <div className="mt-6 space-y-3">
                                <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Envío gratis en compras superiores a $50.000</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Devoluciones gratuitas hasta 30 días</span>
                                </div>
                                <div className="flex items-center space-x-3 text-sm text-neutral-600 dark:text-neutral-400">
                                    <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    <span>Garantía de calidad Aura</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default CardDetails;

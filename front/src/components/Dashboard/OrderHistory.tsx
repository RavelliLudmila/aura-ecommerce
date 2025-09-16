'use client';

import { useAuth } from '@/context/AuthContext';
import { IProduct } from '@/types';
import { getOrders } from '@/utils/order.helper';
import Link from 'next/link';
import { useEffect, useState } from 'react';

const OrderHistory = () => {
    const { userData } = useAuth();
    const [orders, setOrders] = useState<IProduct[]>([]);

    const handleGetOrders = async () => {
        if (userData?.token) {
            const response = await getOrders(userData.token);
            setOrders(response);
        }
    };

    useEffect(() => {
        if (userData?.token) {
            handleGetOrders();
        }
    }, [userData]);

    return (
        <section className="bg-neutral-200 dark:bg-neutral-800 rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold text-neutral-800 dark:text-white mb-6">Historial de Pedidos</h2>
            <div>
                {orders.length ? (
                    orders.map((order: any) => (
                        <div key={order.id} className="border-l-4 border-neutral-500 pl-4 py-2 mb-4">
                            <div className="flex justify-between items-start">
                                <p className="font-semibold text-neutral-800 dark:text-white">Pedido #{order.id}</p>
                            </div>
                            <div className="mt-2">
                                <p className="font-semibold">Productos:</p>
                                <ul className="list-disc ml-6">
                                    {order.products.map((product: any) => (
                                        <li key={product.id} className="mb-2">
                                            <div className="flex items-center gap-4">
                                                <img src={product.image} alt={product.name} className="w-12 h-12 object-cover rounded" />
                                                <div>
                                                    <Link href={`Products/${product.id}`}>
                                                        <p className="font-semibold">{product.name}</p>
                                                    </Link>
                                                    <p className="text-sm text-neutral-600">Precio: ${product.price}</p>
                                                    {product.OrderProduct?.quantity && (
                                                        <p className="text-sm text-neutral-600">Cantidad: {product.OrderProduct.quantity}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="font-semibold text-neutral-800 dark:text-white">No tienes órdenes realizadas</p>
                )}
            </div>
        </section>
    );
};

export default OrderHistory;

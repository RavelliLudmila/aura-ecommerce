import CartItems from '@/components/Cart/CartItems';

export default function CartPage() {
    return (
        <div className="min-h-screen flex flex-col bg-gradient-to-br from-neutral-50 via-white to-neutral-100 dark:from-neutral-950 dark:via-neutral-900 dark:to-neutral-800">
            <main className="flex-grow max-w-7xl mx-auto px-4 py-12">
                <header className="mb-12">
                    <h1 className="text-3xl font-serif text-neutral-900 dark:text-neutral-50 italic">Tu Carrito</h1>
                </header>
                <CartItems />
            </main>
        </div>
    );
}

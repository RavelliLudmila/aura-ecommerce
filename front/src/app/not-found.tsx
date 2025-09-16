import TimerNotFound from '@/components/TimerNotFound';
import Link from 'next/link';

export default function NotFound() {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-neutral-50 dark:bg-neutral-950 text-center p-8">
            <div className="max-w-md mx-auto">
                <h1 className="text-8xl font-serif text-rose-800 dark:text-rose-200 mb-6 italic">404</h1>
                <h2 className="text-2xl font-serif text-neutral-900 dark:text-neutral-50 mb-6 italic">Página no encontrada</h2>
                <p className="font-sans font-light text-neutral-600 dark:text-stone-300 mb-10 leading-relaxed">
                    Ups, la página que buscas no existe. Puede que haya sido movida o eliminada.
                </p>
                <TimerNotFound />
                <Link
                    href="/"
                    className="w-full sm:w-auto bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 hover:to-rose-800 text-white font-sans font-medium py-4 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
                >
                    Volver al inicio
                </Link>
            </div>
        </div>
    );
}

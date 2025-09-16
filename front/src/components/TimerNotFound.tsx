// components/TimerNotFound.tsx
'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function TimerNotFound({ initialCount = 5 }: { initialCount?: number }) {
    const router = useRouter();
    const [count, setCount] = useState(initialCount);

    useEffect(() => {
        const interval = setInterval(() => {
            setCount((prev) => prev - 1);
        }, 1000);

        const timeout = setTimeout(() => {
            router.push('/');
        }, initialCount * 1000);

        return () => {
            clearInterval(interval);
            clearTimeout(timeout);
        };
    }, [router, initialCount]);

    return (
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mb-6">
            Redirigiendo al inicio en {count} segundo{count !== 1 ? 's' : ''}…
        </p>
    );
}

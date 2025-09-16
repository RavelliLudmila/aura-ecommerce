'use client';
import { useRouter } from 'next/navigation';
import type React from 'react';
import { useState } from 'react';
import Swal from 'sweetalert2';

interface SearchProps {
    onSubmit?: () => void;
}

const Search: React.FC<SearchProps> = ({ onSubmit }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (searchQuery.trim().length) {
            router.push(`/Search/${searchQuery.trim()}`);
            onSubmit?.();
        } else {
            Swal.fire({
                title: 'Búsqueda incorrecta',
                text: 'No hay nada para buscar',
                icon: 'error',
            });
        }
    };

    return (
        <form onSubmit={handleSubmit} className="hidden md:flex items-center">
            <div className={`relative transition-all duration-300 ${isFocused ? 'w-80' : 'w-64'}`}>
                <input
                    type="text"
                    placeholder="Buscar productos..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`w-full h-10 pl-10 pr-4 bg-white dark:bg-neutral-800 border-2 rounded-full transition-all duration-300 focus:outline-none text-neutral-900 dark:text-neutral-100 placeholder-neutral-500 dark:placeholder-neutral-400 ${
                        isFocused
                            ? 'border-rose-500 shadow-lg shadow-rose-500/20'
                            : 'border-neutral-300 dark:border-neutral-600 hover:border-rose-300 dark:hover:border-rose-700'
                    }`}
                />
                <button
                    type="submit"
                    className="absolute left-3 top-1/2 transform -translate-y-1/2 text-neutral-500 dark:text-neutral-400 hover:text-rose-600 dark:hover:text-rose-400 transition-colors"
                >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
                        />
                    </svg>
                </button>
            </div>
        </form>
    );
};

export default Search;

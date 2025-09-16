'use client';

import type React from 'react';
import { useState, useEffect } from 'react';
import type { IProduct, ICategory } from '@/types';
import { getProducts, getProductsByCategory } from '@/utils/products.helper';
import { getCategories } from '@/utils/categories.helper';

interface FilterProps {
    onFilterChange: (products: IProduct[]) => void;
}

const Filter: React.FC<FilterProps> = ({ onFilterChange }) => {
    const [categories, setCategories] = useState<ICategory[]>([]);
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [isFetchingCategories, setIsFetchingCategories] = useState(true);

    useEffect(() => {
        const fetchCategories = async () => {
            const fetchedCategories = await getCategories();
            setCategories(fetchedCategories);
            setIsFetchingCategories(false);
        };
        fetchCategories();
    }, []);

    const handleCategoryChange = async (categoryId: string) => {
        setSelectedCategory(categoryId);
        setIsOpen(false);
        setIsLoading(true);

        try {
            const filteredProducts = categoryId === 'all' ? await getProducts() : await getProductsByCategory(categoryId);
            onFilterChange(filteredProducts);
        } catch (error) {
            onFilterChange([]);
        } finally {
            setIsLoading(false);
        }
    };
    const dropdownOptions = [
        { id: 'all', name: 'Todas las categorías' },
        ...categories.map((category) => ({ id: category.id.toString(), name: category.name })),
    ];

    const selectedCategoryName = dropdownOptions.find((cat) => cat.id === selectedCategory)?.name || 'Todas las categorías';

    if (isFetchingCategories) {
        return (
            <div className="mb-8 flex justify-center">
                <div className="inline-flex w-64 justify-center items-center rounded-sm border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-medium text-neutral-700 dark:text-neutral-200 shadow-sm">
                    <div className="w-5 h-5 mr-3 animate-spin rounded-full border-2 border-neutral-300 border-t-red-600"></div>
                    <span>Cargando categorías...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="mb-8 flex justify-center">
            <div className="relative inline-block text-left">
                <button
                    type="button"
                    className={`inline-flex w-64 justify-between items-center rounded-sm border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-medium text-neutral-700 dark:text-neutral-200 shadow-sm hover:bg-neutral-50 dark:hover:bg-neutral-700 focus:outline-none focus:ring-2 focus:ring-red-800 focus:ring-offset-2 focus:ring-offset-neutral-100 dark:focus:ring-offset-neutral-800 transition-all duration-200 ${
                        isLoading ? 'opacity-50 cursor-not-allowed' : ''
                    }`}
                    onClick={() => !isLoading && setIsOpen(!isOpen)}
                    disabled={isLoading}
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                >
                    <span className="flex items-center">
                        {isLoading ? (
                            <div className="w-5 h-5 mr-3 animate-spin rounded-full border-2 border-neutral-300 border-t-red-600"></div>
                        ) : (
                            <svg
                                className="w-5 h-5 mr-3 text-neutral-400 dark:text-neutral-500"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z"
                                />
                            </svg>
                        )}
                        {selectedCategoryName}
                    </span>
                    <svg
                        className={`w-5 h-5 ml-2 transition-transform duration-200 ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </button>

                {isOpen && !isLoading && (
                    <div className="absolute right-0 z-10 mt-2 w-64 origin-top-right rounded-sm bg-white dark:bg-neutral-800 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none border border-neutral-200 dark:border-neutral-700">
                        <div className="py-1" role="menu" aria-orientation="vertical">
                            {dropdownOptions.map((category) => (
                                <button
                                    key={category.id}
                                    className={`block w-full text-left px-4 py-3 text-sm transition-colors duration-200 ${
                                        selectedCategory === category.id
                                            ? 'bg-red-50 dark:bg-red-900/20 text-red-800 dark:text-red-200 font-medium'
                                            : 'text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700'
                                    }`}
                                    role="menuitem"
                                    onClick={() => handleCategoryChange(category.id)}
                                >
                                    <div className="flex items-center">
                                        {selectedCategory === category.id && (
                                            <svg className="w-4 h-4 mr-2 text-red-600 dark:text-red-400" fill="currentColor" viewBox="0 0 20 20">
                                                <path
                                                    fillRule="evenodd"
                                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                    clipRule="evenodd"
                                                />
                                            </svg>
                                        )}
                                        {category.name}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Filter;

import { ICategory } from '@/types';

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function getCategories(): Promise<ICategory[]> {
    console.log('API URL:' + APIURL);
    try {
        const response = await fetch(`${APIURL}/categories`, {
            next: { revalidate: 3600 },
        });
        const categories: ICategory[] = await response.json();
        return categories;
    } catch (error: any) {
        console.warn(error);
        return [];
    }
}

export async function getCategoriesById(id: number) {
    try {
        const categories = await getCategories();
        return categories.find((category) => category.id === id);
    } catch (error) {
        console.warn(error);
        return null;
    }
}

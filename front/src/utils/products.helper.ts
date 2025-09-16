import { IProduct } from '@/types';
import Swal from 'sweetalert2';

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function getProducts(): Promise<IProduct[]> {
    console.log('API URL:' + APIURL);
    try {
        const response = await fetch(`${APIURL}/products`, {
            next: { revalidate: 3600 },
        });
        const products: IProduct[] = await response.json();
        return products;
    } catch (error: any) {
        console.warn(error);
        return [];
    }
}

export async function getProductsById(id: string): Promise<IProduct> {
    try {
        const response = await getProducts();
        const product = response.find((product) => product.id.toString() === id);
        if (!product) throw new Error('Product not found');
        return product;
    } catch (error: any) {
        throw new Error(error);
    }
}

export async function getProductsByName(productName: string): Promise<IProduct[]> {
    try {
        const response = await getProducts();
        let productsFiltered = response.filter((product) => product.name.toLocaleLowerCase().includes(productName.toLocaleLowerCase()));
        if (!productsFiltered.length) {
            Swal.fire({
                title: 'No encontrado',
                text: 'El producto no existe en nuestra tienda',
                icon: 'error',
            });
        }
        return productsFiltered;
    } catch (error) {
        console.warn(error);
        return [];
    }
}

export async function getProductsByCategory(categoryId: string): Promise<IProduct[]> {
    try {
        const response = await getProducts();
        let productsFiltered = response.filter((product) => product.categoryId.toString() === categoryId);
        if (!productsFiltered.length) {
            Swal.fire({
                title: 'No encontrado',
                text: 'No se encontraron productos dentro de esta categoría',
                icon: 'error',
            });
        }
        return productsFiltered;
    } catch (error) {
        console.warn(error);
        return [];
    }
}

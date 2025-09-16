import Swal from 'sweetalert2';

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function createOrder(token: string, products: number[]) {
    console.log('API URL:' + APIURL);
    try {
        const response = await fetch(`${APIURL}/orders`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
                Authorization: token,
            },
            body: JSON.stringify({ products }),
        });
        if (response.ok) {
            Swal.fire({
                title: '¡Gracias por comprar!',
                text: 'Compra realizada con éxito',
                icon: 'success',
            });
            return response.json();
        } else {
            const errorData = await response.json();
            Swal.fire({
                title: 'Error',
                text: errorData.message,
                icon: 'error',
            });
            throw new Error(errorData.message);
        }
    } catch (error: any) {
        throw new Error(error);
    }
}

export async function getOrders(token: string) {
    console.log('API URL:' + APIURL);
    try {
        const response = await fetch(`${APIURL}/users/orders`, {
            method: 'GET',
            headers: {
                'Content-type': 'application/json',
                Authorization: token,
            },
        });
        return response.json();
    } catch (error: any) {
        throw new Error(error);
    }
}

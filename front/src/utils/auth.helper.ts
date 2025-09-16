import { IUserLogin, IUserRegister } from '@/types';
import Swal from 'sweetalert2';

const APIURL = process.env.NEXT_PUBLIC_API_URL;

export async function register(userData: IUserRegister) {
    console.log('API URL:' + APIURL);
    try {
        const response = await fetch(`${APIURL}/users/register`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        if (response.ok) {
            Swal.fire({
                title: 'Registro exitoso',
                text: 'Usuario registrado con éxito',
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

export async function login(userData: IUserLogin) {
    try {
        const response = await fetch(`${APIURL}/users/login`, {
            method: 'POST',
            headers: {
                'Content-type': 'application/json',
            },
            body: JSON.stringify(userData),
        });
        if (response.ok) {
            Swal.fire({
                title: 'Login exitoso',
                text: 'Has iniciado sesión con éxito',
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

import { IUserLogin, IUserLoginErrors, IUserRegister, IUserRegisterErrors } from '@/types';

export const loginValidate = (values: IUserLogin) => {
    const errors: IUserLoginErrors = {};

    if (!values.email) {
        errors.email = 'El email es obligatorio';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = 'Email inválido';
    }

    if (!values.password) {
        errors.password = 'La contraseña es obligatoria';
    }

    return errors;
};

export const registerValidate = (values: IUserRegisterErrors) => {
    const errors: IUserRegisterErrors = {};

    if (!values.name?.trim()) {
        errors.name = 'El nombre completo es obligatorio';
    }

    if (!values.email) {
        errors.email = 'El email es obligatorio';
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = 'Email inválido';
    }

    if (!values.password) {
        errors.password = 'La contraseña es obligatoria';
    } else if (values.password.length < 8) {
        errors.password = 'La contraseña debe tener al menos 8 caracteres';
    }

    if (!values.confirmPassword) {
        (errors as any).confirmPassword = 'Confirma tu contraseña';
    } else if (values.password !== values.confirmPassword) {
        (errors as any).confirmPassword = 'Las contraseñas no coinciden';
    }

    if (!values.address?.trim()) {
        errors.address = 'La dirección es obligatoria';
    }

    if (!values.phone?.trim()) {
        errors.phone = 'El teléfono es obligatorio';
    } else if (!/^\d{7,15}$/.test(values.phone)) {
        errors.phone = 'Teléfono inválido';
    }

    return errors;
};

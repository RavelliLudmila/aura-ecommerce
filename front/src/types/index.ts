export interface ICategory {
    id: number;
    name: string;
}

export interface IProduct {
    id: number;
    name: string;
    description: string;
    price: number;
    stock: number;
    image: string;
    categoryId: number;
}

export interface IUser {
    id: number;
    name: string;
    email: string;
    address: string;
    phone: string;
    role: Role;
}

enum Role {
    USER = 'user',
    ADMIN = 'admin',
}

export interface IUserRegister {
    name: string;
    email: string;
    password: string;
    address: string;
    phone: string;
}

export interface IUserRegisterErrors {
    name?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    address?: string;
    phone?: string;
}

export interface IUserLogin {
    email: string;
    password: string;
}

export interface IUserLoginErrors {
    email?: string;
    password?: string;
}

export interface IUserSession {
    token: string;
    user: IUser;
}

export interface IAuthContext {
    userData: IUserSession | null;
    setUserData: (userData: IUserSession | null) => void;
    logout: () => void;
}

export interface IAuthProvider {
    children: React.ReactNode;
}

export interface IOrder {
    id: number;
    status: string;
    date: Date;
    products: IProduct[];
}

'use client';

import { IAuthContext, IAuthProvider, IUserSession } from '@/types';
import { useRouter } from 'next/navigation';
import { useContext, createContext, useState, useEffect } from 'react';
import Cookies from 'js-cookie';

export const AuthContext = createContext<IAuthContext>({
    userData: null,
    setUserData: () => {},
    logout: () => {},
});

export const AuthProvider: React.FC<IAuthProvider> = ({ children }) => {
    const [userData, setUserData] = useState<IUserSession | null>(null);
    const router = useRouter();

    useEffect(() => {
        const userData = JSON.parse(localStorage.getItem('userSession')!);
        setUserData(userData);
    }, []);

    useEffect(() => {
        if (userData) {
            localStorage.setItem('userSession', JSON.stringify({ token: userData.token, user: userData.user }));
            Cookies.set('userSession', JSON.stringify({ token: userData.token, user: userData.user }));
        }
    }, [userData]);

    const logout = () => {
        if (userData?.user?.id) {
            const cartKey = `cart_${userData.user.id}`;
            localStorage.removeItem(cartKey);
        }
        localStorage.removeItem('cart');
        localStorage.removeItem('userSession');
        Cookies.remove('userSession');
        setUserData(null);
        router.push('/');
    };

    return <AuthContext.Provider value={{ userData, setUserData, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);

'use client';

import { useAuth } from '@/context/AuthContext';

const ProfileSummary = () => {
    const { userData, logout } = useAuth();
    return (
        <section className="bg-neutral-200 dark:bg-neutral-800 rounded-lg shadow-md p-6 sticky top-4">
            <h2 className="text-xl font-bold text-neutral-800 dark:text-white mb-6">Mi Perfil</h2>
            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Nombre:</label>
                    <p className="text-neutral-800 dark:text-white font-medium">{userData?.user.name}</p>
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Email:</label>
                    <p className="text-neutral-800 dark:text-white font-medium">{userData?.user.email}</p>
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Dirección:</label>
                    <p className="text-neutral-800 dark:text-white font-medium">{userData?.user.address}</p>
                </div>
                <div>
                    <label className="text-sm font-medium text-neutral-600 dark:text-neutral-400">Teléfono:</label>
                    <p className="text-neutral-800 dark:text-white font-medium">{userData?.user.phone}</p>
                </div>
            </div>
            <button
                className="w-full mt-6 bg-rose-600 hover:bg-rose-700 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200"
                onClick={logout}
            >
                Cerrar sesión
            </button>
        </section>
    );
};

export default ProfileSummary;

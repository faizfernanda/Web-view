import secureLocalStorage from 'react-secure-storage';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

const useTokenStore = create(
    persist(
        (set) => ({
            token: null,
            setToken: (newToken) => set({ token: newToken }),
            clearToken: () => {
                set({ token: null });
                secureLocalStorage.removeItem('auth-storage');
            },
        }),
        {
            name: 'auth-storage', // nama key di localStorage
            storage: createJSONStorage(() => secureLocalStorage),
        }
    )
);

export default useTokenStore;
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import secureLocalStorage from "react-secure-storage";

const useUserStore = create(
    persist(
        (set) => ({
            user: null,
            setUser: (user) => set({ user }),
        }),
        {
            name: "user-storage",
            storage: createJSONStorage(() => secureLocalStorage),
        }
    ),
);

export default useUserStore;
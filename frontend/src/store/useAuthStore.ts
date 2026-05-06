"use client";

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface User {
  id: string;
  name: string;
  email: string;
  isCircleMember: boolean;
  memberTier?: "Platinum" | "Gold" | "Silver";
}

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: async (email, password) => {
        if (email === "emilcastle2608@gmail.com" && password === "emi123") {
          const testUser: User = {
            id: "u1",
            name: "Emiliano Castillo",
            email: "emilcastle2608@gmail.com",
            isCircleMember: true,
            memberTier: "Platinum"
          };
          set({ user: testUser, isAuthenticated: true });
          return true;
        }
        return false;
      },
      logout: () => set({ user: null, isAuthenticated: false }),
    }),
    {
      name: 'ma-auth-storage',
    }
  )
);

import { create } from "zustand";
import type { CurrentUser, TokenPair } from "../lib/api";
interface AuthState { tokens: TokenPair | null; user: CurrentUser | null; setSession: (tokens: TokenPair, user: CurrentUser) => void; clearSession: () => void; }
export const useAuthStore = create<AuthState>((set) => ({ tokens: null, user: null, setSession: (tokens, user) => set({ tokens, user }), clearSession: () => set({ tokens: null, user: null }) }));

const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000/api/v1";
export type Role = "super_admin" | "admin" | "teacher" | "accounts" | "student";
export interface TokenPair { access_token: string; refresh_token: string; token_type: "bearer"; }
export interface CurrentUser { id: string; email: string; role: Role; status: string; created_at: string; }
export async function login(email: string, password: string): Promise<TokenPair> { const response = await fetch(`${API_URL}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) }); if (!response.ok) throw new Error((await response.json()).detail ?? "Unable to sign in"); return response.json() as Promise<TokenPair>; }
export async function getMe(accessToken: string): Promise<CurrentUser> { const response = await fetch(`${API_URL}/auth/me`, { headers: { Authorization: `Bearer ${accessToken}` } }); if (!response.ok) throw new Error("Your session has expired"); return response.json() as Promise<CurrentUser>; }

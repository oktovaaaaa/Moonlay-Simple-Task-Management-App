import type { User } from "./types";

export function saveLogin(token: string, user: User) {
  localStorage.setItem("token", token);
  localStorage.setItem("user", JSON.stringify(user));
}

export const getToken = () => localStorage.getItem("token");
export const getUser = (): User | null => JSON.parse(localStorage.getItem("user") ?? "null");

// setelah dimuat ulang tanpa data login, halaman utama mengarahkan ke login
export function logout() {
  localStorage.clear();
  window.location.reload();
}

export function saveLogin(token: string, name: string) {
  localStorage.setItem("token", token);
  localStorage.setItem("name", name);
}

export const getToken = () => localStorage.getItem("token");
export const getName = () => localStorage.getItem("name") ?? "";

// setelah dimuat ulang tanpa token, halaman utama mengarahkan ke login
export function logout() {
  localStorage.clear();
  window.location.reload();
}
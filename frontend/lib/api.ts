import { getToken, logout } from "./auth";
import type { Captcha, LoginInput, Status, Task, TaskInput, User } from "./types";

async function request(path: string, method = "GET", body?: object) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${getToken()}` },
    body: body && JSON.stringify(body),
  });
  if (response.status === 401 && path !== "/login") logout();
  if (response.status === 204) return;

  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error ?? "Server tidak bisa dihubungi");
  return data;
}

export const getCaptcha = (): Promise<Captcha> => request("/captcha");
export const login = (input: LoginInput): Promise<{ token: string; user: User }> => request("/login", "POST", input);

export const getUsers = (): Promise<User[]> => request("/users");
export const getTasks = (): Promise<Task[]> => request("/tasks");
export const createTask = (input: TaskInput): Promise<Task> => request("/tasks", "POST", input);
export const updateTask = (id: number, input: TaskInput): Promise<Task> => request(`/tasks/${id}`, "PATCH", input);
export const updateStatus = (id: number, status: Status): Promise<Task> =>
  request(`/tasks/${id}/status`, "PATCH", { status });
export const deleteTask = (id: number): Promise<void> => request(`/tasks/${id}`, "DELETE");

export const askChatbot = (question: string): Promise<{ answer: string }> => request("/chat", "POST", { question });

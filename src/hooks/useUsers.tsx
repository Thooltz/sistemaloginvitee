import { api } from "../services/api";

export type User = { id: number; name: string; email?: string };

export async function listUsers() {
  const { data } = await api.get<User[]>("/users");
  return data;
}

export async function updateUser(id: number, body: Partial<User>) {
  const { data } = await api.put<User>(`/users/${id}`, body);
  return data;
}

export async function deleteUser(id: number) {
  await api.delete(`/users/${id}`);
}

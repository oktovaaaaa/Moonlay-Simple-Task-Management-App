"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Avatar from "@/components/Avatar";
import TaskBoard from "@/components/TaskBoard";
import TaskForm from "@/components/TaskForm";
import { deleteTask, getTasks, getUsers, updateTask } from "@/lib/api";
import { getName, getToken, logout } from "@/lib/auth";
import type { Task, User } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>();
  const [users, setUsers] = useState<User[]>([]);
  const [form, setForm] = useState<{ task?: Task }>();
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    Promise.all([getTasks(), getUsers()]).then(
      ([tasks, users]) => {
        setTasks(tasks);
        setUsers(users);
      },
      (error) => setError(error.message),
    );
  }, [router]);

  // menunggu perubahan tersimpan, lalu mengambil daftar task terbaru.
  async function refreshTasks(change?: Promise<unknown>) {
    try {
      await change;
      setTasks(await getTasks());
      setError("");
    } catch (error) {
      setError((error as Error).message);
    }
  }

  function confirmDelete(task: Task) {
    if (confirm(`Hapus task "${task.title}"?`)) refreshTasks(deleteTask(task.id));
  }

  function closeForm() {
    setForm(undefined);
  }

  if (!tasks) return <p className="p-8 text-gray-600">{error || "Memuat..."}</p>;

  return (
    <>
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3">
          <Image src="/logo.svg" alt="TataTugas" width={152} height={32} loading="eager" className="mr-auto" />
          <Avatar name={getName()} />
          <span className="hidden text-sm font-medium sm:block">{getName()}</span>
          <button className="button-text text-gray-600" onClick={logout}>Keluar</button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h1 className="text-xl font-bold">Papan task</h1>
            <p className="text-sm text-gray-600">
              {tasks.filter((task) => task.status === "done").length} dari {tasks.length} task selesai
            </p>
          </div>
          <button className="button" onClick={() => setForm({})}>+ Tambah task</button>
        </div>

        {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        <TaskBoard
          tasks={tasks}
          onEdit={(task) => setForm({ task })}
          onDelete={confirmDelete}
          onStatusChange={(task, status) => refreshTasks(updateTask(task.id, { status }))}
        />
      </main>

      {form && (
        <TaskForm
          task={form.task}
          users={users}
          onClose={closeForm}
          onSaved={() => {
            closeForm();
            refreshTasks();
          }}
        />
      )}
    </>
  );
}

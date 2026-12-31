"use client";

import { Plus, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Avatar from "@/components/Avatar";
import ChatBox from "@/components/ChatBox";
import Sidebar, { type Filter } from "@/components/Sidebar";
import TaskBoard from "@/components/TaskBoard";
import TaskForm from "@/components/TaskForm";
import { deleteTask, getTasks, getUsers, updateTask } from "@/lib/api";
import { getUser } from "@/lib/auth";
import type { Status, Task, User } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const [me, setMe] = useState<User>();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [search, setSearch] = useState("");
  const [form, setForm] = useState<Partial<Task>>();
  const [chatOpen, setChatOpen] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const user = getUser();
    if (!user) {
      router.replace("/login");
      return;
    }
    Promise.all([getTasks(), getUsers()]).then(
      ([tasks, users]) => {
        setTasks(tasks);
        setUsers(users);
        setMe(user);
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

  if (!me) return <p className="p-8 text-muted">{error || "Memuat..."}</p>;

  const assigneeID = filter === "mine" ? me.id : filter;
  const shownTasks = tasks.filter(
    (task) =>
      (assigneeID === "all" || task.assignee_id === assigneeID) &&
      task.title.toLowerCase().includes(search.trim().toLowerCase()),
  );

  // task baru mengikuti kolom dan anggota tim yang sedang dipilih.
  function addTask(status: Status) {
    setForm({ status, assignee_id: assigneeID === "all" ? undefined : assigneeID });
  }

  return (
    <div className="lg:flex">
      <Sidebar
        tasks={tasks}
        users={users}
        me={me}
        filter={filter}
        onFilter={setFilter}
        onOpenChat={() => setChatOpen(true)}
      />

      <main className="m-3 min-w-0 flex-1 rounded-2xl bg-white">
        <header className="flex flex-wrap items-center gap-3 border-b border-line px-4 py-4 sm:px-6">
          <h1 className="mr-auto text-xl font-bold">Papan task</h1>
          <label className="relative order-1 grow basis-48 sm:order-none sm:grow-0 sm:basis-56">
            <Search size={16} className="absolute top-1/2 left-3 -translate-y-1/2 text-muted" />
            <input
              type="search"
              aria-label="Cari task"
              placeholder="Cari task"
              className="input mt-0 pl-9"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <button className="button" onClick={() => addTask("todo")}>
            <Plus size={18} /> Tambah task
          </button>
          <span title={me.name} className="order-1 sm:order-none">
            <Avatar user={me} size="size-9 text-sm" />
          </span>
        </header>

        {error && (
          <p role="alert" className="mx-4 mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:mx-6">{error}</p>
        )}
        <TaskBoard
          tasks={shownTasks}
          onAdd={addTask}
          onEdit={setForm}
          onDelete={confirmDelete}
          onStatusChange={(task, status) => refreshTasks(updateTask(task.id, { status }))}
        />
      </main>

      <ChatBox open={chatOpen} onClose={() => setChatOpen(false)} />
      {form && (
        <TaskForm
          task={form}
          users={users}
          onClose={closeForm}
          onSaved={() => {
            closeForm();
            refreshTasks();
          }}
        />
      )}
    </div>
  );
}

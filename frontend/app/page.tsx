"use client";

import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Avatar from "@/components/Avatar";
import ChatBox from "@/components/ChatBox";
import DeleteDialog from "@/components/DeleteDialog";
import Sidebar, { type Filter } from "@/components/Sidebar";
import TaskFilters from "@/components/TaskFilters";
import TaskForm from "@/components/TaskForm";
import TaskStats from "@/components/TaskStats";
import TaskTable from "@/components/TaskTable";
import { isAssignee } from "@/lib/access";
import { deleteTask, getTasks, getUsers, updateStatus } from "@/lib/api";
import { getUser } from "@/lib/auth";
import { defaultFilters, filterTasks } from "@/lib/filters";
import type { Task, User } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const [me, setMe] = useState<User>();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [filters, setFilters] = useState(defaultFilters);
  const [form, setForm] = useState<Partial<Task>>();
  const [deleting, setDeleting] = useState<Task>();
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

  async function refreshTasks(change?: Promise<unknown>) {
    try {
      await change;
      setTasks(await getTasks());
      setError("");
    } catch (error) {
      setError((error as Error).message);
    }
  }

  function closeForm() {
    setForm(undefined);
  }

  if (!me) return <p className="p-8 text-muted">{error || "Memuat..."}</p>;

  const assigneeID = filter === "mine" ? me.id : filter;
  const memberTasks = tasks.filter((task) => assigneeID === "all" || isAssignee(task, assigneeID));

  function addTask() {
    setForm({
      status: filters.status === "all" ? "todo" : filters.status,
      assignee_id: assigneeID === "all" ? undefined : assigneeID,
    });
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
        <header className="flex items-center gap-3 border-b border-line px-4 py-4 sm:px-6">
          <h1 className="mr-auto text-lg font-bold whitespace-nowrap sm:text-xl">Daftar task</h1>
          <button className="button whitespace-nowrap max-sm:px-3" onClick={addTask}>
            <Plus size={18} /> Tambah task
          </button>
          <span title={me.name} className="max-sm:hidden">
            <Avatar user={me} size="size-9 text-sm" />
          </span>
        </header>

        {error && (
          <p role="alert" className="mx-4 mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700 sm:mx-6">{error}</p>
        )}
        <TaskStats tasks={memberTasks} />
        <TaskFilters filters={filters} onChange={setFilters} />
        <TaskTable
          tasks={filterTasks(memberTasks, filters)}
          me={me}
          onEdit={setForm}
          onDelete={setDeleting}
          onStatusChange={(task, status) => refreshTasks(updateStatus(task.id, status))}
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
      {deleting && (
        <DeleteDialog
          task={deleting}
          onClose={() => setDeleting(undefined)}
          onConfirm={() => {
            setDeleting(undefined);
            refreshTasks(deleteTask(deleting.id));
          }}
        />
      )}
    </div>
  );
}

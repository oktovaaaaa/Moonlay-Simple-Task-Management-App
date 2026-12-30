"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { getTasks } from "@/lib/api";
import { getName, getToken, logout } from "@/lib/auth";
import type { Task } from "@/lib/types";

export default function HomePage() {
  const router = useRouter();
  const [tasks, setTasks] = useState<Task[]>();
  const [error, setError] = useState("");

  useEffect(() => {
    if (!getToken()) {
      router.replace("/login");
      return;
    }
    getTasks().then(setTasks, (error) => setError(error.message));
  }, [router]);

  if (error) return <p className="p-8 text-red-600">{error}</p>;
  if (!tasks) return <p className="p-8">Memuat...</p>;

  return (
    <main className="space-y-4 p-8">
      <h1 className="text-xl font-bold">Halo, {getName()}</h1>
      <ul className="list-disc pl-5">
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} ({task.assignee.name})
          </li>
        ))}
      </ul>
      <button className="button" onClick={logout}>Keluar</button>
    </main>
  );
}
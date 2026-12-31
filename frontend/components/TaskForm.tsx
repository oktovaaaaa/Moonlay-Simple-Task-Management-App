"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import Field from "./Field";
import { createTask, updateTask } from "@/lib/api";
import { statuses, type Status, type Task, type User } from "@/lib/types";

const formatTime = (value: string) =>
  new Date(value).toLocaleString("id-ID", { dateStyle: "medium", timeStyle: "short" });

type Props = { task: Partial<Task>; users: User[]; onClose: () => void; onSaved: () => void };

export default function TaskForm({ task, users, onClose, onSaved }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [title, setTitle] = useState(task.title ?? "");
  const [description, setDescription] = useState(task.description ?? "");
  const [status, setStatus] = useState<Status>(task.status ?? "todo");
  const [deadline, setDeadline] = useState(task.deadline ?? "");
  const [assignee, setAssignee] = useState(task.assignee_id === null ? "all" : String(task.assignee_id ?? ""));
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => dialog.current?.showModal(), []);

  async function saveTask(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    setError("");
    if (!title.trim() || !deadline || !assignee) return;

    setLoading(true);
    const assignee_id = assignee === "all" ? null : Number(assignee);
    const input = { title: title.trim(), description, status, deadline, assignee_id };
    try {
      await (task.id ? updateTask(task.id, input) : createTask(input));
      onSaved();
    } catch (error) {
      setError((error as Error).message);
      setLoading(false);
    }
  }

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-label={task.id ? "Edit task" : "Tambah task"}
      className="m-auto w-full max-w-lg rounded-2xl p-6 text-ink backdrop:bg-ink/40"
    >
      <form onSubmit={saveTask} noValidate className="space-y-4">
        <h2 className="text-lg font-bold">{task.id ? "Edit task" : "Tambah task"}</h2>

        <Field id="title" label="Judul" error={submitted && !title.trim() ? "Judul wajib diisi" : ""}>
          <input id="title" className="input" value={title} maxLength={150} onChange={(event) => setTitle(event.target.value)} />
        </Field>
        <Field id="description" label="Deskripsi" optional>
          <textarea
            id="description"
            className="input"
            rows={3}
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="status" label="Status">
            <select id="status" className="input" value={status} onChange={(event) => setStatus(event.target.value as Status)}>
              {statuses.map(({ value, label }) => (
                <option key={value} value={value}>{label}</option>
              ))}
            </select>
          </Field>
          <Field id="deadline" label="Deadline" error={submitted && !deadline ? "Pilih tanggal deadline" : ""}>
            <input
              id="deadline"
              className="input"
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
            />
          </Field>
        </div>
        <Field id="assignee" label="Assignee" error={submitted && !assignee ? "Pilih penanggung jawab task" : ""}>
          <select id="assignee" className="input" value={assignee} onChange={(event) => setAssignee(event.target.value)}>
            <option value="" disabled>Pilih user</option>
            <option value="all">Semua user</option>
            {users.map((user) => (
              <option key={user.id} value={user.id}>{user.name}</option>
            ))}
          </select>
        </Field>

        {task.created_at && task.updated_at && (
          <p className="text-xs text-muted">
            Dibuat {formatTime(task.created_at)} · Diubah {formatTime(task.updated_at)}
          </p>
        )}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <div className="flex justify-end gap-2">
          <button type="button" className="button-text" onClick={() => dialog.current?.close()}>Batal</button>
          <button className="button" disabled={loading}>{loading ? "Menyimpan..." : "Simpan"}</button>
        </div>
      </form>
    </dialog>
  );
}

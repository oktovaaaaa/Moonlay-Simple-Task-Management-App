import Avatar from "./Avatar";
import { statuses, type Status, type Task } from "@/lib/types";

type Props = {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (task: Task, status: Status) => void;
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: Props) {
  return (
    <article className="space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
      <div>
        <h3 className="font-semibold wrap-break-word">{task.title}</h3>
        {task.description && (
          <p className="mt-1 text-sm wrap-break-word whitespace-pre-line text-gray-600">{task.description}</p>
        )}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
        <span className="flex min-w-0 items-center gap-2">
          <Avatar name={task.assignee.name} />
          <span className="truncate">{task.assignee.name}</span>
        </span>
        <Deadline task={task} />
      </div>

      <div className="flex flex-wrap items-center gap-1 border-t border-gray-100 pt-3 text-sm">
        <select
          aria-label={`Status ${task.title}`}
          className="mr-auto cursor-pointer rounded-lg border border-gray-300 bg-white px-2 py-1"
          value={task.status}
          onChange={(event) => onStatusChange(task, event.target.value as Status)}
        >
          {statuses.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        <button className="button-text text-primary" onClick={() => onEdit(task)}>Edit</button>
        <button className="button-text text-red-600" onClick={() => onDelete(task)}>Hapus</button>
      </div>
    </article>
  );
}

function Deadline({ task }: { task: Task }) {
  // hasilnya seperti 2026-12-31, sama dengan format deadline.
  const today = new Date().toLocaleDateString("sv-SE");
  const isActive = task.status !== "done";
  const date = new Date(`${task.deadline}T00:00`).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  if (isActive && task.deadline < today) return <span className="badge bg-red-50 text-red-700">Terlambat · {date}</span>;
  if (isActive && task.deadline === today) return <span className="badge bg-accent/30">Hari ini</span>;
  return <span className="badge bg-gray-100 text-gray-600">{date}</span>;
}

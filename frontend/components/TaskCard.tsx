import { Clock } from "lucide-react";
import Avatar from "./Avatar";
import TaskMenu, { type TaskActions } from "./TaskMenu";
import type { Task } from "@/lib/types";

export default function TaskCard({ task, ...actions }: TaskActions & { task: Task }) {
  return (
    <article className="rounded-xl border border-line bg-white p-3.5">
      <div className="flex items-start justify-between gap-2">
        <h3 className="min-w-0 font-semibold wrap-break-word">{task.title}</h3>
        <TaskMenu task={task} {...actions} />
      </div>
      {task.description && (
        <p className="mt-1 line-clamp-3 text-sm wrap-break-word whitespace-pre-line text-muted">{task.description}</p>
      )}

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-sm text-muted">
        <span className="flex min-w-0 items-center gap-2">
          <Avatar user={task.assignee} />
          <span className="truncate">{task.assignee.name}</span>
        </span>
        <Deadline task={task} />
      </div>
    </article>
  );
}

function Deadline({ task }: { task: Task }) {
  // hasilnya seperti 2026-12-31, sama dengan format deadline.
  const today = new Date().toLocaleDateString("sv-SE");
  const isActive = task.status !== "done";
  const date = new Date(`${task.deadline}T00:00`);

  let text = date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  let style = "";
  if (isActive && task.deadline < today) {
    text = `Lewat ${text}`;
    style = "font-semibold text-red-700";
  } else if (isActive && task.deadline === today) {
    text = "Hari ini";
    style = "font-semibold text-amber-800";
  }

  return (
    <time
      dateTime={task.deadline}
      title={date.toLocaleDateString("id-ID", { dateStyle: "full" })}
      className={`flex items-center gap-1.5 ${style}`}
    >
      <Clock size={15} /> {text}
    </time>
  );
}

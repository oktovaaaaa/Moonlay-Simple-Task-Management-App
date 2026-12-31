import { Clock } from "lucide-react";
import Avatar from "./Avatar";
import TaskMenu, { type TaskActions } from "./TaskMenu";
import { getDeadlineState } from "@/lib/filters";
import { statuses, type Status, type Task } from "@/lib/types";

export default function TaskTable({ tasks, ...actions }: TaskActions & { tasks: Task[] }) {
  if (tasks.length === 0) {
    return (
      <p className="m-4 rounded-xl border border-dashed border-gray-300 p-10 text-center text-muted sm:m-6">
        Tidak ada task
      </p>
    );
  }

  return (
    <div className="m-4 rounded-xl border border-line sm:m-6">
      <table aria-label="Daftar task" className="block text-left md:table md:w-full">
        <thead className="hidden text-sm text-muted md:table-header-group">
          <tr className="*:px-4 *:py-3 *:font-medium">
            <th className="w-full">Task</th>
            <th>Status</th>
            <th>Assignee</th>
            <th>Deadline</th>
            <th>Aksi</th>
          </tr>
        </thead>
        <tbody className="block md:table-row-group">
          {tasks.map((task) => (
            <tr
              key={task.id}
              className="relative flex flex-wrap items-center gap-x-4 gap-y-3 border-line p-4 text-sm not-first:border-t md:table-row md:border-t md:*:px-4 md:*:py-3"
            >
              <td className="w-full pr-10">
                <p className="text-base font-semibold wrap-anywhere">{task.title}</p>
                <p className="line-clamp-2 wrap-anywhere text-muted">{task.description}</p>
              </td>
              <td>
                <StatusBadge status={task.status} />
              </td>
              <td>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Avatar user={task.assignee} />
                  <div>
                    <p>{task.assignee?.name ?? "Semua user"}</p>
                    <p className="text-xs text-muted">Dari {task.created_by.name}</p>
                  </div>
                </div>
              </td>
              <td>
                <Deadline task={task} />
              </td>
              <td className="absolute top-3 right-3 md:static">
                <TaskMenu task={task} {...actions} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StatusBadge({ status }: { status: Status }) {
  const { label, icon: Icon, badge } = statuses.find(({ value }) => value === status)!;
  return (
    <span className={`flex w-fit items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${badge}`}>
      <Icon size={14} /> {label}
    </span>
  );
}

function Deadline({ task }: { task: Task }) {
  const state = getDeadlineState(task);
  const date = new Date(`${task.deadline}T00:00`);

  let text = date.toLocaleDateString("id-ID", { day: "numeric", month: "short" });
  let style = "text-muted";
  if (state === "late") {
    text = `Lewat ${text}`;
    style = "font-semibold text-red-700";
  } else if (state === "today") {
    text = "Hari ini";
    style = "font-semibold text-amber-800";
  }

  return (
    <time
      dateTime={task.deadline}
      title={date.toLocaleDateString("id-ID", { dateStyle: "full" })}
      className={`flex items-center gap-1.5 whitespace-nowrap ${style}`}
    >
      <Clock size={15} /> {text}
    </time>
  );
}

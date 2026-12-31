import { Plus } from "lucide-react";
import TaskCard from "./TaskCard";
import type { TaskActions } from "./TaskMenu";
import { statuses, type Status, type Task } from "@/lib/types";

type Props = TaskActions & { tasks: Task[]; onAdd: (status: Status) => void };

// satu kolom untuk setiap status.
export default function TaskBoard({ tasks, onAdd, ...actions }: Props) {
  return (
    <div className="grid items-start gap-4 p-4 sm:grid-cols-2 sm:p-6 xl:grid-cols-4">
      {statuses.map(({ value, label, icon: Icon, color }) => {
        const columnTasks = tasks.filter((task) => task.status === value);
        return (
          <section key={value} aria-label={label} className="min-w-0 space-y-2.5">
            <div className="flex items-center gap-2 pl-1">
              <Icon size={18} className={color} />
              <h2 className="font-semibold">{label}</h2>
              <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-muted">
                {columnTasks.length}
              </span>
              <button aria-label={`Tambah ke ${label}`} className="button-icon ml-auto" onClick={() => onAdd(value)}>
                <Plus size={18} />
              </button>
            </div>

            <div className="space-y-2 rounded-2xl border border-dashed border-gray-300 p-2">
              {columnTasks.map((task) => (
                <TaskCard key={task.id} task={task} {...actions} />
              ))}
              {columnTasks.length === 0 && <p className="p-6 text-center text-sm text-muted">Tidak ada task</p>}
            </div>
          </section>
        );
      })}
    </div>
  );
}

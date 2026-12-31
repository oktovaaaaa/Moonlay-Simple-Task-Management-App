import TaskCard from "./TaskCard";
import { statuses, type Status, type Task } from "@/lib/types";

type Props = {
  tasks: Task[];
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (task: Task, status: Status) => void;
};

// satu kolom untuk setiap status.
export default function TaskBoard({ tasks, ...actions }: Props) {
  return (
    <div className="grid gap-4 md:grid-cols-3 md:items-start">
      {statuses.map(({ value, label, color }) => {
        const columnTasks = tasks.filter((task) => task.status === value);
        return (
          <section key={value} aria-label={label} className="min-w-0 space-y-3 rounded-2xl bg-gray-100 p-3">
            <h2 className="flex items-center gap-2 px-1 font-semibold">
              <span className={`size-2.5 rounded-full ${color}`} />
              {label}
              <span className="ml-auto text-sm font-normal text-gray-500">{columnTasks.length}</span>
            </h2>
            {columnTasks.map((task) => (
              <TaskCard key={task.id} task={task} {...actions} />
            ))}
            {columnTasks.length === 0 && (
              <p className="rounded-xl border border-dashed border-gray-300 p-6 text-center text-sm text-gray-500">
                Belum ada task
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}

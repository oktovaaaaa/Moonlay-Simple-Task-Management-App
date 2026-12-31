import { getDeadlineState } from "@/lib/filters";
import { statuses, type Task } from "@/lib/types";

// task yang lewat deadline juga tetap dihitung di statusnya
export default function TaskStats({ tasks }: { tasks: Task[] }) {
  const count = (check: (task: Task) => boolean) => tasks.filter(check).length;
  const items = [
    { label: "Total", color: "", total: tasks.length },
    ...statuses.map(({ value, label, color }) => ({ label, color, total: count((task) => task.status === value) })),
    { label: "Lewat deadline", color: "text-red-700", total: count((task) => getDeadlineState(task) === "late") },
  ];

  return (
    <dl
      aria-label="Jumlah task"
      className="mx-4 mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-line bg-line sm:mx-6 sm:grid-cols-6"
    >
      {items.map(({ label, color, total }) => (
        <div key={label} className="bg-white px-3 py-2 sm:px-4">
          <dt className="text-xs text-muted">{label}</dt>
          <dd className={`text-xl font-bold ${color}`}>{total}</dd>
        </div>
      ))}
    </dl>
  );
}

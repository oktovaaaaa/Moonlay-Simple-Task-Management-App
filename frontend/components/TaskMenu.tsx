import { Ellipsis, Pencil, Trash2 } from "lucide-react";
import { useRef } from "react";
import { statuses, type Status, type Task } from "@/lib/types";

export type TaskActions = {
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onStatusChange: (task: Task, status: Status) => void;
};

// tombol titik tiga di kartu, berisi pindah status, edit, dan hapus.
export default function TaskMenu({ task, onEdit, onDelete, onStatusChange }: TaskActions & { task: Task }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const close = () => menu.current?.removeAttribute("open");

  return (
    <details
      ref={menu}
      className="relative"
      onKeyDown={(event) => event.key === "Escape" && close()}
      // menutup menu saat user mengklik di luar menu.
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && close()}
    >
      <summary
        aria-label={`Menu ${task.title}`}
        className="button-icon -mt-1.5 -mr-2 list-none [&::-webkit-details-marker]:hidden"
      >
        <Ellipsis size={18} />
      </summary>

      <div
        tabIndex={-1}
        onClick={close}
        className="absolute right-0 z-10 w-44 rounded-xl border border-line bg-white p-1.5 shadow-lg outline-none *:w-full"
      >
        <p className="px-3 py-1 text-xs text-muted">Pindah ke</p>
        {statuses
          .filter(({ value }) => value !== task.status)
          .map(({ value, label, icon: Icon, color }) => (
            <button key={value} className="button-text" onClick={() => onStatusChange(task, value)}>
              <Icon size={16} className={color} /> {label}
            </button>
          ))}
        <hr className="my-1.5 border-line" />
        <button className="button-text" onClick={() => onEdit(task)}>
          <Pencil size={16} /> Edit
        </button>
        <button className="button-text text-red-700" onClick={() => onDelete(task)}>
          <Trash2 size={16} /> Hapus
        </button>
      </div>
    </details>
  );
}

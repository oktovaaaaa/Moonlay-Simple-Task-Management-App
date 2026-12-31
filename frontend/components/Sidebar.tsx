import { CircleUser, LayoutDashboard, LogOut, Sparkles } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";
import Avatar from "./Avatar";
import { logout } from "@/lib/auth";
import type { Task, User } from "@/lib/types";

// angka berarti id anggota tim yang dipilih
export type Filter = "all" | "mine" | number;

type Props = {
  tasks: Task[];
  users: User[];
  me: User;
  filter: Filter;
  onFilter: (filter: Filter) => void;
  onOpenChat: () => void;
};

// di hp menjadi baris menu di atas, di laptop menjadi menu samping
export default function Sidebar({ tasks, users, me, filter, onFilter, onOpenChat }: Props) {
  const countTasks = (user: User) => tasks.filter((task) => task.assignee_id === user.id).length;
  const itemProps = (value: Filter) => ({ active: filter === value, onClick: () => onFilter(value) });

  return (
    <aside className="flex flex-wrap items-center justify-between gap-3 px-4 pt-4 lg:sticky lg:top-0 lg:h-screen lg:w-56 lg:shrink-0 lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:gap-6 lg:py-6 lg:pr-1">
      <Image src="/logo.svg" alt="TataTugas" width={152} height={32} loading="eager" className="lg:ml-2" />

      <nav aria-label="Pilih task" className="order-last flex w-full gap-1 overflow-x-auto lg:order-none lg:flex-col">
        <Item {...itemProps("all")} icon={<LayoutDashboard size={18} />} label="Semua task" count={tasks.length} />
        <Item {...itemProps("mine")} icon={<CircleUser size={18} />} label="Task saya" count={countTasks(me)} />

        <h2 className="mt-5 mb-1 hidden px-3 text-sm text-muted lg:block">Anggota tim</h2>
        {users.map((user) => (
          <Item
            key={user.id}
            {...itemProps(user.id)}
            icon={<Avatar user={user} size="size-6 text-[11px]" />}
            label={user.name}
            count={countTasks(user)}
          />
        ))}
      </nav>

      <div className="flex lg:mt-auto lg:flex-col lg:gap-1">
        <button className="button-text hover:bg-white/60" onClick={onOpenChat}>
          <Sparkles size={18} /> Asisten AI
        </button>
        <button className="button-text hover:bg-white/60" onClick={logout}>
          <LogOut size={18} /> <span className="max-sm:sr-only">Keluar</span>
        </button>
      </div>
    </aside>
  );
}

type ItemProps = { icon: ReactNode; label: string; count: number; active: boolean; onClick: () => void };

function Item({ icon, label, count, active, onClick }: ItemProps) {
  return (
    <button
      aria-pressed={active}
      onClick={onClick}
      className={`button-text shrink-0 ${active ? "bg-white text-primary hover:bg-white" : "hover:bg-white/60"}`}
    >
      {icon}
      {label}
      <span className="ml-auto pl-1 font-normal text-muted">{count}</span>
    </button>
  );
}

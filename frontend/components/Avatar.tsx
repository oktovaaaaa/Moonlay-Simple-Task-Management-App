import { Users } from "lucide-react";
import type { User } from "@/lib/types";

const colors = ["bg-violet-100 text-violet-700", "bg-primary/15 text-primary", "bg-amber-100 text-amber-800"];

export default function Avatar({ user, size = "size-7 text-xs" }: { user: User | null; size?: string }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-bold ${size} ${user ? colors[user.id % colors.length] : "bg-surface text-muted"}`}
    >
      {user ? user.name[0] : <Users size={14} />}
    </span>
  );
}

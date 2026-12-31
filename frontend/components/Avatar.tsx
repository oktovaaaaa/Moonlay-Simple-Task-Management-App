import type { User } from "@/lib/types";

const colors = ["bg-violet-100 text-violet-700", "bg-primary/15 text-primary", "bg-amber-100 text-amber-800"];

// avatar huruf pertama user, warnanya tetap untuk user yang sama
export default function Avatar({ user, size = "size-7 text-xs" }: { user: User; size?: string }) {
  return (
    <span
      aria-hidden
      className={`flex shrink-0 items-center justify-center rounded-full font-bold ${size} ${colors[user.id % colors.length]}`}
    >
      {user.name[0]}
    </span>
  );
}

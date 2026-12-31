import { CircleCheck, CircleDashed, CircleDot, Eye, type LucideIcon } from "lucide-react";

export type User = { id: number; name: string };

export type Captcha = { id: string; image: string };

export type LoginInput = { email: string; password: string; captcha_id: string; captcha_answer: string };

export type Status = "todo" | "in_progress" | "in_review" | "done";

export type TaskInput = {
  title: string;
  description: string;
  status: Status;
  deadline: string;
  assignee_id: number | null;
};

export type Task = TaskInput & {
  id: number;
  created_by_id: number;
  created_at: string;
  updated_at: string;
  assignee: User | null;
  created_by: User;
};

export const statuses: { value: Status; label: string; icon: LucideIcon; color: string; badge: string }[] = [
  { value: "todo", label: "Todo", icon: CircleDashed, color: "text-slate-500", badge: "bg-slate-100 text-slate-700" },
  { value: "in_progress", label: "Doing", icon: CircleDot, color: "text-amber-600", badge: "bg-amber-50 text-amber-800" },
  { value: "in_review", label: "In Review", icon: Eye, color: "text-violet-600", badge: "bg-violet-50 text-violet-700" },
  { value: "done", label: "Done", icon: CircleCheck, color: "text-primary", badge: "bg-primary/10 text-primary" },
];

import { CircleCheck, CircleDashed, CircleDot, Eye, type LucideIcon } from "lucide-react";

export type User = { id: number; name: string; username: string };

export type Captcha = { id: string; image: string };

export type LoginInput = { username: string; password: string; captcha_id: string; captcha_answer: string };

export type Status = "todo" | "in_progress" | "in_review" | "done";

export type TaskInput = {
  title: string;
  description: string;
  status: Status;
  deadline: string;
  assignee_id: number;
};

export type Task = TaskInput & { id: number; assignee: User };

// urutannya sama dengan urutan kolom di papan.
export const statuses: { value: Status; label: string; icon: LucideIcon; color: string }[] = [
  { value: "todo", label: "Todo", icon: CircleDashed, color: "text-slate-500" },
  { value: "in_progress", label: "Doing", icon: CircleDot, color: "text-amber-600" },
  { value: "in_review", label: "In Review", icon: Eye, color: "text-violet-600" },
  { value: "done", label: "Done", icon: CircleCheck, color: "text-primary" },
];

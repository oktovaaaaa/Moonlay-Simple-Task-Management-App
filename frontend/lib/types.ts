export type User = { id: number; name: string; username: string };

export type Status = "todo" | "in_progress" | "done";

export type TaskInput = {
  title: string;
  description: string;
  status: Status;
  deadline: string;
  assignee_id: number;
};

export type Task = TaskInput & { id: number; assignee: User };

export const statuses: { value: Status; label: string; color: string }[] = [
  { value: "todo", label: "Todo", color: "bg-gray-400" },
  { value: "in_progress", label: "In Progress", color: "bg-accent" },
  { value: "done", label: "Done", color: "bg-primary" },
];

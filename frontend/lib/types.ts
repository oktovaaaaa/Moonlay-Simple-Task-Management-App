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
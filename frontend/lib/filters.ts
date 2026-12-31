import type { Status, Task } from "./types";

export type Filters = { search: string; status: Status | "all"; deadline: string; sort: string };

export const defaultFilters: Filters = { search: "", status: "all", deadline: "all", sort: "urgent" };

export const deadlineOptions = [
  { value: "all", label: "Semua deadline" },
  { value: "late", label: "Lewat deadline" },
  { value: "today", label: "Hari ini" },
  { value: "upcoming", label: "Akan datang" },
];

type SortOption = { value: string; label: string; compare: (a: Task, b: Task) => number };

const isDone = (task: Task) => Number(task.status === "done");
const compareDeadline = (a: Task, b: Task) => a.deadline.localeCompare(b.deadline);
const compareCreated = (a: Task, b: Task) => Date.parse(a.created_at) - Date.parse(b.created_at) || a.id - b.id;
const compareUpdated = (a: Task, b: Task) => Date.parse(a.updated_at) - Date.parse(b.updated_at) || a.id - b.id;
const compareTitle = (a: Task, b: Task) => a.title.localeCompare(b.title, "id");

export const sortOptions: SortOption[] = [
  { value: "urgent", label: "Paling mendesak", compare: (a, b) => isDone(a) - isDone(b) || compareDeadline(a, b) },
  { value: "nearest", label: "Deadline terdekat", compare: compareDeadline },
  { value: "farthest", label: "Deadline terjauh", compare: (a, b) => compareDeadline(b, a) },
  { value: "newest", label: "Terbaru dibuat", compare: (a, b) => compareCreated(b, a) },
  { value: "oldest", label: "Terlama dibuat", compare: compareCreated },
  { value: "updated", label: "Terakhir diubah", compare: (a, b) => compareUpdated(b, a) },
  { value: "title_asc", label: "Judul A-Z", compare: compareTitle },
  { value: "title_desc", label: "Judul Z-A", compare: (a, b) => compareTitle(b, a) },
];

export function getDeadlineState(task: Task) {
  const today = new Date().toLocaleDateString("sv-SE");
  if (task.status === "done") return "done";
  if (task.deadline === today) return "today";
  return task.deadline < today ? "late" : "upcoming";
}

export function filterTasks(tasks: Task[], { search, status, deadline, sort }: Filters) {
  const text = search.trim().toLowerCase();
  return tasks
    .filter(
      (task) =>
        (status === "all" || task.status === status) &&
        (deadline === "all" || getDeadlineState(task) === deadline) &&
        `${task.title} ${task.description}`.toLowerCase().includes(text),
    )
    .sort(sortOptions.find(({ value }) => value === sort)?.compare);
}

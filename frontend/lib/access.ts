import type { Task } from "./types";

export const isCreator = (task: Task, userID: number) => task.created_by_id === userID;

export const isAssignee = (task: Task, userID: number) => task.assignee_id === null || task.assignee_id === userID;

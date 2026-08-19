import type { Task } from "../../../prisma/generated/client"

export { TaskPriority, TaskStatus } from "../../../prisma/generated/client"
export type { Task };

export type TaskResponse = Omit<Task, "user_id">
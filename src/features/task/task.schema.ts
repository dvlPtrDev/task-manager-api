import z from "zod";
import { TaskPriority, TaskStatus } from "./task.types";

export const CreateTaskSchema = z.object({
    category_id: z.number().int().positive().optional(),
    name: z.string().min(1).max(255),
    desc: z.string().max(2000).optional(),
    status: z.enum(TaskStatus).default(TaskStatus.PENDING),
    priority: z.enum(TaskPriority).default(TaskPriority.LOW),
    due_at: z.coerce.date().optional()
})
export const UpdateTaskSchema = CreateTaskSchema.partial();
export const TaskIdParamSchema = z.object({
    task_id: z.coerce.number().int().positive()
})

export type CreateTaskPayload = z.infer<typeof CreateTaskSchema>
export type UpdateTaskPayload = z.infer<typeof UpdateTaskSchema>
export type TaskIdParamPayload = z.infer<typeof TaskIdParamSchema>

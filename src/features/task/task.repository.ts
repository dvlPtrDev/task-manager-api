import { prisma, PrismaClient } from "../../config/db.config";
import { CreateTaskPayload, UpdateTaskPayload } from "./task.schema";
import { ErrorResult, SuccessResult } from "../../shared/response/response.schema";
import { TaskResponse, TaskStatus } from "./task.types";
import { safeDatabaseOperation } from "../../shared/prisma/prisma.wrapper";

export class TaskRepository {
    private orm: PrismaClient;

    constructor() {
        this.orm = prisma;
    }

    create(
        userId: number,
        dto: CreateTaskPayload,
        completedAt: Date | null
    ): Promise<SuccessResult<TaskResponse> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.create({
                data: {
                    ...dto,
                    user_id: userId,
                    completed_at: completedAt
                },
                omit: {
                    user_id: true,
                },
            })
        );
    }

    getAll(
        userId: number
    ): Promise<SuccessResult<TaskResponse[]> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.findMany({
                where: {
                    user_id: userId,
                },
                omit: {
                    user_id: true,
                },
            })
        );
    }

    getById(
        userId: number,
        taskId: number
    ): Promise<SuccessResult<TaskResponse | null> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.findFirst({
                where: {
                    user_id: userId,
                    task_id: taskId,
                },
                omit: {
                    user_id: true,
                },
            })
        );
    }

    deleteById(
        userId: number,
        taskId: number
    ): Promise<SuccessResult<{ count: number }> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.deleteMany({
                where: {
                    user_id: userId,
                    task_id: taskId,
                },
            })
        );
    }

    updateById(
        payload: UpdateTaskPayload,
        userId: number,
        taskId: number,
        completedAt: Date | null
    ): Promise<SuccessResult<{ count: number }> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.updateMany({
                where: {
                    user_id: userId,
                    task_id: taskId,
                },
                data: {
                    ...payload,
                    completed_at: completedAt
                },
            })
        );
    }
    completeTask(userId: number, taskId: number): 
        Promise<SuccessResult<{ count: number }> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.updateMany({
                where: {
                    user_id: userId,
                    task_id: taskId,
                },
                data: {
                    status: TaskStatus.DONE,
                    completed_at: new Date()
                },
            })
        );
    }
    getCompletedAt(
        userId: number,
        taskId: number
    ): Promise<SuccessResult<{ completed_at: Date | null } | null> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.task.findFirst({
                where: {
                    user_id: userId,
                    task_id: taskId,
                },
                select: {
                    completed_at: true,
                },
            })
        );
    }
}
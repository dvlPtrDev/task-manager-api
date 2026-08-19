import { FastifyReply, FastifyRequest } from "fastify";
import { TaskService } from "./task.service";
import { CreateTaskPayload, UpdateTaskPayload } from "./task.schema";
import { sendReply } from "../../shared/response/response.helper";
import { SuccessCode } from "../../shared/http/http.types";

export class TaskController {
    constructor(
        private service: TaskService
    ) {}

    async createTask(
        req: FastifyRequest<{ Body: CreateTaskPayload }>,
        rep: FastifyReply
    ): Promise<FastifyReply> {
        const result = await this.service.add(req.auth!.userId, req.body);

        if (!result.success) {
            return sendReply(rep)(result);
        }

        return sendReply(rep)(result, SuccessCode.CREATED);
    }

    async getAllTasks(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        const userId = req.auth.userId;
        const result = await this.service.getAll(userId);

        return sendReply(rep)(result);
    }

    async getTask(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        const userId = req.auth.userId;
        const taskId = req.task.taskId;
        const result = await this.service.getOne(userId, taskId);

        return sendReply(rep)(result);
    }

    async deleteTask(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        const userId = req.auth.userId;
        const taskId = req.task.taskId;
        const result = await this.service.deleteOne(userId, taskId);

        if (!result.success) return sendReply(rep)(result);

        return sendReply(rep)(result, SuccessCode.DELETED);
    }

    async updateTask(
        req: FastifyRequest<{ Body: UpdateTaskPayload }>,
        rep: FastifyReply
    ) {
        const userId = req.auth.userId;
        const taskId = req.task.taskId;

        const result = await this.service.updateTask(userId, taskId, req.body);
        if (!result.success) return sendReply(rep)(result);

        return sendReply(rep)(result, SuccessCode.UPDATED)
    }
    async completeTask(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        const userId = req.auth.userId;
        const taskId = req.task.taskId;
        const result = await this.service.complete(userId, taskId);
        if (!result.success) return sendReply(rep)(result)
        
        sendReply(rep)(result, SuccessCode.UPDATED)
    }
}
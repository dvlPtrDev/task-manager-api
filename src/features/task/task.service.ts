import { ErrorCode } from "../../shared/http/http.types";
import { failure, success } from "../../shared/response/response.helper";
import { ErrorResult, SuccessResult } from "../../shared/response/response.schema";
import { TaskRepository } from "./task.repository";
import { Task, TaskResponse, TaskStatus } from "./task.types";
import { CreateTaskPayload, UpdateTaskPayload } from "./task.schema";

export class TaskService {
    constructor(
        private repository: TaskRepository
    ) {}

    async add(userId: number, dto: CreateTaskPayload): Promise<ErrorResult | SuccessResult<TaskResponse>> {
        let completedAt = null;
        if (dto.status === TaskStatus.DONE) completedAt = new Date();

        return this.repository.create(userId, dto, completedAt);
    }

    async getAll(userId: number) {
        const result = await this.repository.getAll(userId);
        if (!result.success) return result;

        return success(result.data)
    }
    async getOne(userId: number, taskId: number) {
        const result = await this.repository.getById(userId, taskId);
        if (!result.success) return result;
        if (result.data === null) return failure(
            ErrorCode.NOT_FOUND, 
            "Task not found"
        )
        return success(result.data)
    }

    async deleteOne(userId: number, taskId: number): Promise<SuccessResult<null> | ErrorResult> {
        const result = await this.repository.deleteById(userId, taskId);    
        if (!result.success) return result;

        if (result.data.count === 0) 
            return failure(ErrorCode.NO_CHANGE, "Any task was modified");
        
        return success(null);
    }
    async updateTask(userId: number, taskId: number, dto: UpdateTaskPayload): Promise<SuccessResult<null> | ErrorResult> {
        const completedAtResult = await this.repository.getCompletedAt(userId, taskId);


        if (!completedAtResult.success) return completedAtResult;
        if (!completedAtResult.data) 
            return failure(
                ErrorCode.NOT_FOUND,
                "Task not found"
            )

        const newCompletedAt = this.resolveCompletedAt(completedAtResult.data.completed_at, dto.status)
        
        const updateResult = await this.repository.updateById(dto, userId, taskId, newCompletedAt);
        if (!updateResult.success) return updateResult;

        if (updateResult.data.count === 0) {
            return failure(
                ErrorCode.NO_CHANGE,
                "No task was modified"
            )           
        }
        return success(null)
    }
    async complete(userId: number, taskId: number) {
        const currentCompletedAt = await this.repository.getCompletedAt(userId, taskId);

        if (!currentCompletedAt.success) return currentCompletedAt;
        if (!currentCompletedAt.data) return failure(
            ErrorCode.NOT_FOUND,
            "Task not found"
        )

        if (!currentCompletedAt.data.completed_at) {
            const completeResult = await this.repository.completeTask(userId, taskId);  
            
            if (!completeResult.success) return completeResult
            if (completeResult.data.count === 0) return failure(
                ErrorCode.INTERNAL_ERROR,
                "Task couldn't be modified"
            )
        }
        return success(null)
    }
    private resolveCompletedAt(currentCompletedAt: Date | null, status?: TaskStatus): Date | null {
        if (!status) return currentCompletedAt;
        if (status === TaskStatus.DONE) return currentCompletedAt ?? new Date()

        return null;
    }
}
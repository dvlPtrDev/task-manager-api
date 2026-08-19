import { FastifyReply, FastifyRequest, HookHandlerDoneFunction } from "fastify";
import { handleZodResult } from "../../shared/validation/zod.helper";
import { sendReply } from "../../shared/response/response.helper";
import { CreateTaskSchema, TaskIdParamPayload, TaskIdParamSchema, UpdateTaskPayload, UpdateTaskSchema } from "./task.schema";
import { rawAuthorizationHeaderSchema } from "../../shared/jwt/jwt.schema";
import { ErrorCode } from "../../shared/http/http.types";

export default class TaskMiddleware {
    validateNewTaskPayload(
        req: FastifyRequest,
        rep: FastifyReply,
        done: HookHandlerDoneFunction
    ): void {
        const bodyResult = handleZodResult(
            CreateTaskSchema.safeParse(req.body)
        );
        if (!bodyResult.success) {
            sendReply(rep)(bodyResult);
            return;
        }
        req.body = bodyResult.data;
        
        done(); 
    }
    validateTaskIdParams(
        req: FastifyRequest<{ Params: TaskIdParamPayload }>,
        rep: FastifyReply,
        done: HookHandlerDoneFunction
    ) {
        const taskIdParamResult = handleZodResult(
            TaskIdParamSchema.safeParse(req.params)
        )
        if (!taskIdParamResult.success) {
            sendReply(rep)(taskIdParamResult);
            return;
        }
        req.task = {
            taskId: taskIdParamResult.data.task_id
        }
        done()
    }
    
    validateUpdateTaskBody(
        req: FastifyRequest<{ Body: UpdateTaskPayload}>,
        rep: FastifyReply,
        done: HookHandlerDoneFunction
    ) {
        const result = handleZodResult(UpdateTaskSchema.safeParse(req.body));
        if (!result.success) {
            sendReply(rep)(result);
        }
        done();
    }
}
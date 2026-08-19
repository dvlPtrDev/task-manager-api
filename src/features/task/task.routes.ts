import { FastifyInstance } from "fastify";
import { CreateTaskPayload, TaskIdParamPayload, UpdateTaskPayload } from "./task.schema";
import { taskController } from "../../factory";
import { AuthorizationPayload } from "../../shared/validation/auth/auth.schema";
import { validateJwt } from "../../shared/jwt/jwt.middleware";
import TaskMiddleware from "./task.middleware";
import { TaskController } from "./task.controller";

export default class TaskRoutes {
    private fst: FastifyInstance;
    private middleware: TaskMiddleware;
    private controller: TaskController;

    constructor(fst: FastifyInstance, middleware: TaskMiddleware, controller: TaskController) {
        this.fst = fst;
        this.middleware = middleware
        this.controller = controller
    }
    register = () => {
        this.createTask();
        this.getTasks();
        this.deleteTask();
        this.updateTask();
        this.completeTask();
    }
    private createTask() {
        this.fst.post<{
            Body: CreateTaskPayload,
            Headers: AuthorizationPayload
        }>(
            "/tasks",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateNewTaskPayload
                ]
            },
            this.controller.createTask.bind(this.controller)
        );
    }
    private getTasks() {
        this.fst.get<{
            Headers: AuthorizationPayload
        }>(
            "/tasks",
            { preHandler: validateJwt },
            this.controller.getAllTasks.bind(this.controller)
        );
        this.fst.get<{
            Headers: AuthorizationPayload,
            Params: TaskIdParamPayload
        }>(
            "/tasks/:task_id",
            {
                preHandler: [
                    this.middleware.validateTaskIdParams,
                    validateJwt
                ]
            },
            this.controller.getTask.bind(this.controller)
        );
    }
    private deleteTask() {
        this.fst.delete<{
            Headers: AuthorizationPayload,
            Params: TaskIdParamPayload
        }>(
            "/tasks/:task_id",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateTaskIdParams
                ]
            },
            taskController.deleteTask.bind(taskController)
        )
    }
    private updateTask() {
        this.fst.patch<{

            Headers: AuthorizationPayload,
            Params: TaskIdParamPayload,
            Body: UpdateTaskPayload
        }>(
            "/tasks/:task_id",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateTaskIdParams,
                    this.middleware.validateUpdateTaskBody
                ]
            },
            this.controller.updateTask.bind(this.controller)
        )
    }
    private completeTask() {
        this.fst.patch<{
            Headers: AuthorizationPayload,
            Params: TaskIdParamPayload
        }>(
            "/tasks/:task_id/complete",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateTaskIdParams
                ]
            },
            this.controller.completeTask.bind(this.controller)
        )
    }



}
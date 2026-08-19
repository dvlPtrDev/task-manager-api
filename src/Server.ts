import Fastify, { FastifyError, FastifyInstance } from "fastify";
import { failure, sendReply } from "./shared/response/response.helper";
import { fstErrorMapper } from "./shared/mappers/fastify.mapper";
import TaskRoutes from "./features/task/task.routes";
import { categoryController, categoryMiddleware, taskController, taskMiddleware } from "./factory";
import CategoryRoutes from "./features/category/category.routes";

type ServerOptions = {
    debug?: boolean;
    port?: number;
    host?: string;
}
export default class Server {
    private f: FastifyInstance; 
    private opt: Required<ServerOptions>;
    constructor(opt: ServerOptions = {}) {
        this.opt = {
            debug: false,
            port: 1111,
            host: "localhost",
            ...opt
        };
        this.f = Fastify({ logger: this.opt.debug });
        
    }
    async startServer() {
        this.loadRoutes()   
        this.modifyErrors()
        await this.f.listen({
            host: this.opt.host,
            port: this.opt.port
        })
        console.clear()
        console.log(`\x1b[34mServer listening at: http://${this.opt.host}:${this.opt.port}\x1b[0m\n\x1b[32mDev mode: ${this.opt.debug}\x1b[0m`)
    }
    private loadRoutes() {
        const taskRoutes = new TaskRoutes(this.f, taskMiddleware, taskController);
        const categoryRoutes = new CategoryRoutes(this.f, categoryMiddleware, categoryController)

        this.f.register(taskRoutes.register);
        this.f.register(categoryRoutes.register);
    }
    private modifyErrors() {
        this.f.setErrorHandler((error: FastifyError, req, rep) => {
        const errObj = failure(
            fstErrorMapper(error),
            error.message
        );

        return sendReply(rep)(errObj);
    });
    }
}

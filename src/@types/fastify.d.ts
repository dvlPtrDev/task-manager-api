import "fastify";

declare module "fastify" {
    interface FastifyRequest {
        auth: {
            userId: number,
        }
        task: {
            taskId: number,
        }
        category: {
            categoryId: number,
        }
    }
}
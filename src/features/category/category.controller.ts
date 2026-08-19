import { FastifyReply, FastifyRequest } from "fastify";
import { CreateCategoryPayload, UpdateCategoryPayload } from "./category.schema";
import { sendReply } from "../../shared/response/response.helper";
import { SuccessCode } from "../../shared/http/http.types";
import { CategoryService } from "./category.service";

export class CategoryController {
    constructor(
        private service: CategoryService
    ) {}

    async create(
        req: FastifyRequest<{ Body: CreateCategoryPayload }>,
        rep: FastifyReply
    ): Promise<FastifyReply> {
        const result = await this.service.add(req.auth.userId, req.body);
        console.log(result);
        if (!result.success) {
            return sendReply(rep)(result);
        }

        return sendReply(rep)(result, SuccessCode.CREATED);
    }

    async getAll(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        const result = await this.service.getAll(req.auth.userId);

        return sendReply(rep)(result);
    }

    async getOne(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        const result = await this.service.getOne(req.auth.userId, req.category.categoryId);

        return sendReply(rep)(result);
    }

    async deleteOne(
        req: FastifyRequest,
        rep: FastifyReply
    ) {
        console.log("service:", this.service);
        console.log("deleteOne:", this.service.deleteOne);
        console.log("typeof:", typeof this.service.deleteOne);
        const result = await this.service.deleteOne(req.auth.userId, req.category.categoryId);
        if (!result.success) return sendReply(rep)(result);

        return sendReply(rep)(result, SuccessCode.DELETED);
    }

    async update(
        req: FastifyRequest<{ Body: UpdateCategoryPayload }>,
        rep: FastifyReply
    ) {
        const result = await this.service.update(req.auth.userId, req.category.categoryId, req.body);
        if (!result.success) return sendReply(rep)(result);

        return sendReply(rep)(result, SuccessCode.UPDATED)
    }
}
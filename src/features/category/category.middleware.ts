import { FastifyReply, FastifyRequest, HookHandlerDoneFunction } from "fastify";
import { handleZodResult } from "../../shared/validation/zod.helper";
import { sendReply } from "../../shared/response/response.helper";
import { CategoryIdParamPayload, CategoryIdParamSchema, CreateCategorySchema, UpdateCategoryPayload, UpdateCategorySchema } from "./category.schema";

export default class CategoryMiddleware {
    validateNewCategoryPayload(
        req: FastifyRequest,
        rep: FastifyReply,
        done: HookHandlerDoneFunction
    ): void {
        const bodyResult = handleZodResult(
            CreateCategorySchema.safeParse(req.body)
        );
        if (!bodyResult.success) {
            sendReply(rep)(bodyResult);
            return;
        }
        req.body = bodyResult.data;
        
        done(); 
    }
    validateCategoryIdParams(
        req: FastifyRequest<{ Params: CategoryIdParamPayload }>,
        rep: FastifyReply,
        done: HookHandlerDoneFunction
    ) {
        const result = handleZodResult(
            CategoryIdParamSchema.safeParse(req.params)
        )
        if (!result.success) {
            sendReply(rep)(result);
            return;
        }
        req.category = {
            categoryId: result.data.category_id
        }
        done()
    }
    
    validateUpdateCategoryBody(
        req: FastifyRequest<{ Body: UpdateCategoryPayload }>,
        rep: FastifyReply,
        done: HookHandlerDoneFunction
    ) {
        const result = handleZodResult(UpdateCategorySchema.safeParse(req.body));
        if (!result.success) {
            sendReply(rep)(result);
            return;
        }
        done();
    }
}
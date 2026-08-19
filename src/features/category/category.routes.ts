import { FastifyInstance } from "fastify";
import { CategoryIdParamPayload, CreateCategoryPayload, UpdateCategoryPayload } from "./category.schema";
import { categoryController, taskController } from "../../factory";
import { AuthorizationPayload } from "../../shared/validation/auth/auth.schema";
import { validateJwt } from "../../shared/jwt/jwt.middleware";
import { CategoryController } from "./category.controller";
import CategoryMiddleware from "./category.middleware";

export default class CategoryRoutes {
    private fst: FastifyInstance;
    private middleware: CategoryMiddleware;
    private controller: CategoryController;

    constructor(fst: FastifyInstance, middleware: CategoryMiddleware, controller: CategoryController) {
        this.fst = fst;
        this.middleware = middleware
        this.controller = controller
    }
    register = () => {
        this.createCategory();
        this.getCategory();
        this.deleteOne();
        this.update();
    }
    private createCategory() {
        this.fst.post<{
            Body: CreateCategoryPayload,
            Headers: AuthorizationPayload
        }>(
            "/category",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateNewCategoryPayload
                ]
            },
            this.controller.create.bind(this.controller)
        );
    }
    private getCategory() {
        this.fst.get<{
            Headers: AuthorizationPayload
        }>(
            "/category",
            { preHandler: validateJwt },
            this.controller.getAll.bind(this.controller)
        );
        this.fst.get<{
            Headers: AuthorizationPayload,
            Params: CategoryIdParamPayload
        }>(
            "/category/:category_id",
            {
                preHandler: [
                    this.middleware.validateCategoryIdParams,
                    validateJwt
                ]
            },
            this.controller.getOne.bind(this.controller)
        );
    }
    private deleteOne() {
        this.fst.delete<{
            Headers: AuthorizationPayload,
            Params: CategoryIdParamPayload
        }>(
            "/category/:category_id",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateCategoryIdParams
                ]
            },
            this.controller.deleteOne.bind(categoryController)
        )
    }
    private update() {
        this.fst.patch<{
            Headers: AuthorizationPayload,
            Params: CategoryIdParamPayload,
            Body: UpdateCategoryPayload
        }>(
            "/category/:category_id",
            {
                preHandler: [
                    validateJwt,
                    this.middleware.validateCategoryIdParams,
                    this.middleware.validateUpdateCategoryBody
                ]
            },
            this.controller.update.bind(this.controller)
        )
    }
}
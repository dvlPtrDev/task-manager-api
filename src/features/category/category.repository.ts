import { prisma, PrismaClient } from "../../config/db.config";
import { CreateCategoryPayload, UpdateCategoryPayload } from "./category.schema";
import { ErrorResult, SuccessResult } from "../../shared/response/response.schema";
import { CategoryResponse } from "./category.types";
import { safeDatabaseOperation } from "../../shared/prisma/prisma.wrapper";

export class CategoryRepository {
    private orm: PrismaClient;

    constructor() {
        this.orm = prisma;
    }

    create(
        userId: number,
        dto: CreateCategoryPayload,
    ): Promise<SuccessResult<CategoryResponse> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.category.create({
                data: {
                    ...dto,
                    user_id: userId,
                },
            })
        );
    }

    getAll(
        userId: number
    ): Promise<SuccessResult<CategoryResponse[]> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.category.findMany({
                where: {
                    user_id: userId,
                },
            })
        );
    }

    getById(
        userId: number,
        categoryId: number
    ): Promise<SuccessResult<CategoryResponse | null> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.category.findFirst({
                where: {
                    user_id: userId,
                    category_id: categoryId,
                },
            })
        );
    }

    deleteById(
        userId: number,
        categoryId: number
    ): Promise<SuccessResult<{ count: number }> | ErrorResult> {
        console.log(userId);
        console.log(categoryId);
        
        return safeDatabaseOperation(() =>
            this.orm.category.deleteMany({
                where: {
                    user_id: userId,
                    category_id: categoryId,
                },
            })
        );
    }

    updateById(
        payload: UpdateCategoryPayload,
        userId: number,
        categoryId: number
    ): Promise<SuccessResult<{ count: number }> | ErrorResult> {
        return safeDatabaseOperation(() =>
            this.orm.category.updateMany({
                where: {
                    user_id: userId,
                    category_id: categoryId,
                },
                data: {
                    ...payload,
                },
            })
        );
    }
}
import { ErrorCode } from "../../shared/http/http.types";
import { failure, success } from "../../shared/response/response.helper";
import { ErrorResult, SuccessResult } from "../../shared/response/response.schema";
import { CategoryRepository } from "./category.repository";
import { CreateCategoryPayload, UpdateCategoryPayload } from "./category.schema";
import { CategoryResponse } from "./category.types";

export class CategoryService {
    constructor(
        private repository: CategoryRepository
    ) {}

    async add(userId: number, dto: CreateCategoryPayload): Promise<ErrorResult | SuccessResult<CategoryResponse>> {
        return this.repository.create(userId, dto);
    }

    async getAll(userId: number) {
        const result = await this.repository.getAll(userId);
        if (!result.success) return result;

        return success(result.data)
    }
    async getOne(userId: number, categoryId: number) {
        const result = await this.repository.getById(userId, categoryId);
        if (!result.success) return result;
        if (result.data === null) return failure(
            ErrorCode.NOT_FOUND, 
            "Category not found"
        )
        return success(result.data)
    }

    async deleteOne(userId: number, categoryId: number): Promise<SuccessResult<null> | ErrorResult> {
        console.log(userId)
        console.log(categoryId)
        const result = await this.repository.deleteById(userId, categoryId); 

        if (!result.success) return result;
        
        if (result.data.count === 0) 
            return failure(ErrorCode.NO_CHANGE, "Any category was modified");
        
        return success(null);
    }
    async update(userId: number, categoryId: number, dto: UpdateCategoryPayload): Promise<SuccessResult<null> | ErrorResult> {
        const updateResult = await this.repository.updateById(dto, userId, categoryId);
        if (!updateResult.success) return updateResult;

        if (updateResult.data.count === 0) {
            return failure(
                ErrorCode.NO_CHANGE,
                "No category was modified"
            )           
        }
        return success(null)
    }
}
import type { Category } from "../../../prisma/generated/client"

export type CategoryResponse = Omit<Category, "category_id">
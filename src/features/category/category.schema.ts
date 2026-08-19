import z from "zod";

export const CreateCategorySchema = z.object({
    user_id: z.number().int().positive(),
    name: z.string().min(1).max(255),
    desc: z.string().max(2000).optional(),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),  
})
export const UpdateCategorySchema = z.object({
    name: z.string().min(1).max(255),
    desc: z.string().max(2000),
    color: z.string().regex(/^#[0-9A-Fa-f]{6}$/),
}).partial()

export const CategoryIdParamSchema = z.object({
    category_id: z.coerce.number().int().positive()
})  

export type  CreateCategoryPayload  = z.infer<typeof CreateCategorySchema>
export type  UpdateCategoryPayload  = z.infer<typeof UpdateCategorySchema>
export type CategoryIdParamPayload = z.infer<typeof CategoryIdParamSchema>

import { z } from "zod";

export const AuthorizationSchema = z.object({
    authorization: z.string(),
})

export type AuthorizationPayload = z.infer<typeof AuthorizationSchema>

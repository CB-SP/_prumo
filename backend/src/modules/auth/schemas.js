import { z } from "zod"

export const loginSchema = z.object({
    email: z.email(),
    password: z.string().trim().min(8)
}).strict()

export const refreshTokenSchema = z.object({
    refresh_token: z.string().min(10)
})
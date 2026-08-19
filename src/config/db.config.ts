import { PrismaPg } from "@prisma/adapter-pg"
import { PrismaClient } from "../../prisma/generated/client"
import { env } from "./env.config"

const connectionString = `${env.loadVar("DATABASE_URL")}`

const adapter = new PrismaPg({ connectionString })
export const prisma = new PrismaClient({ adapter })

export type { PrismaClient } from "../../prisma/generated/client"
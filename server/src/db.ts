import { config } from 'dotenv'
import { PrismaNeon } from '@prisma/adapter-neon'
import { PrismaClient } from './config/prisma/client.js'

config({ path: ['.env.local', '.env'] })

const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is missing in environment variables')
}

const adapter = new PrismaNeon({
  connectionString,
})

export const prisma = new PrismaClient({ adapter })
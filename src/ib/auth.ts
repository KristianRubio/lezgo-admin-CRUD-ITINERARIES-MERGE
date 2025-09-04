import { betterAuth } from 'better-auth'
import { prismaAdapter } from 'better-auth/adapters/prisma'
import prisma from '../config/prisma'

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'mysql',
  }),
  // Allow requests from the frontend development server
  trustedOrigins: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:3001'],
  emailAndPassword: {
    enabled: true,
  },
  // Enable CORS for better-auth
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
  },
})

export type AuthType = {
  user: typeof auth.$Infer.Session.user | null
  session: typeof auth.$Infer.Session.session | null
}
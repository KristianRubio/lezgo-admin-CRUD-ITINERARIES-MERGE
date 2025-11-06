// src/lib/auth.ts
import { betterAuth } from 'better-auth';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import prisma from '../config/prisma';

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: 'mysql',

    // ADD THIS COMMENT
    // @ts-expect-error - 'schema' is a valid property but types might be mismatched
    schema: {
      user: {
        modelName: 'User',
        id: 'id',
        email: 'email',
        emailVerified: 'emailVerified',
        accounts: 'accounts',
      },
      account: {
        modelName: 'Account',
        id: 'id',
        userId: 'userId',
        providerId: 'providerId',
        accountId: 'accountId',
        password: 'password',
      },
      session: {
        modelName: 'Session',
        id: 'id',
        userId: 'userId',
        expiresAt: 'expiresAt',
      },
    },
  }),
  trustedOrigins: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:3001'],
  emailAndPassword: {
    enabled: true,
  },
  cors: {
    origin: ['http://localhost:5173', 'http://localhost:3000', 'http://localhost:3001'],
    credentials: true,
  },
});

export type AuthType = {
  user: typeof auth.$Infer.Session.user | null;
  session: typeof auth.$Infer.Session.session | null;
};

import { z } from 'zod';

// A generic schema for validating that a request parameter is a string ID.
// Updated for Better Auth which uses string IDs instead of numeric
export const stringIdParamSchema = z.object({
id: z.string().min(1, {
   message: "Parameter 'id' must be a non-empty string.",
  }),
});

// A generic schema for validating common pagination query parameters.
export const paginationQuerySchema = z.object({
   page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
   limit: z.string().regex(/^\d+$/).transform(Number).optional().default('10'),
   search: z.string().optional(), 
});

// A generic schema for validating a request body that must contain an email.
export const emailBodySchema = z.object({
  mail: z.string({ required_error: 'Email is required' }).email('Invalid email format'),
});

// A generic schema for validating a password, often combined with other schemas.
export const passwordSchema = z.string()
.min(8, 'Password must be at least 8 characters long')
.max(100, 'Password must be no more than 100 characters long');

// Schema for validating the body of a "create user" request
// Updated to match Better Auth user model
export const createUserSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: passwordSchema, // <-- FIXED
  firstName: z.string().optional(), // <-- FIXED
  lastName: z.string().optional(), // <-- FIXED
  image: z.string().url("Image must be a valid URL").optional(),
  emailVerified: z.boolean().optional().default(false),
});

// Keep the old numeric schema for backward compatibility if needed
export const numericIdParamSchema = z.object({  
  id: z.string().refine((val) => /^\d+$/.test(val), {
     message: "Parameter 'id' must be a numeric string.",
    }),
});

export * from './validators';
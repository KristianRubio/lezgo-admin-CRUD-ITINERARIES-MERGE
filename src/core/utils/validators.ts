import { z } from 'zod';

// A generic schema for validating that a request parameter is a numeric string.
// Useful for endpoints like /items/:id
export const numericIdParamSchema = z.object({
  id: z.string().refine((val) => /^\d+$/.test(val), {
    message: "Parameter 'id' must be a numeric string.",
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
  email: z.string({ required_error: 'Email is required' }).email('Invalid email format'),
});

// A generic schema for validating a password, often combined with other schemas.
export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters long')
  .max(100, 'Password must be no more than 100 characters long');

// Schema for validating the body of a "create user" request
export const createUserSchema = z.object({
  email: z.string().email("Invalid email format"),
  firstname: z.string().min(2, "First name must be at least 2 characters"),
  lastname: z.string().min(2, "Last name must be at least 2 characters"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export * from './validators';

import { z } from 'zod';

// Validate string IDs (Better Auth uses string IDs)
export const stringIdParamSchema = z.object({
  id: z.string().min(1, { message: "Parameter 'id' must be a non-empty string." }),
});

// Pagination query validation
export const paginationQuerySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default('10'),
  search: z.string().optional(),
});

// Email validation
export const emailBodySchema = z.object({
  email: z.string({ required_error: 'Email is required' }).email('Invalid email format'), 
});

// Password validation 
export const passwordSchema = z.string()
  .min(8, 'Password must be at least 8 characters long')
  .max(100, 'Password must be no more than 100 characters long');

// Create user validation (Keeps all necessary user fields)
export const createUserSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: passwordSchema,
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  image: z.string().url('Image must be a valid URL').optional(),
  emailVerified: z.boolean().optional().default(false),
});

// Numeric ID validation (for backward compatibility)
export const numericIdParamSchema = z.object({
  id: z.string().refine((val) => /^\d+$/.test(val), {
    message: "Parameter 'id' must be a numeric string.",
  }),
});

// Itinerary creation schema (NEW)
export const createItinerarySchema = z.object({
  title: z.string().min(1, 'Title is required').max(255, 'Title must be less than 255 characters'),
  totalCost: z.number().nonnegative('Total cost must be non-negative').optional(),
  days: z
    .array(
      z.object({
        locations: z
          .array(
            z.object({
              locationName: z
                .string()
                .min(1, 'Location name is required')
                .max(255, 'Location name must be less than 255 characters'),
              latitude: z.number().optional(),
              longitude: z.number().optional(),
              cost: z.number().nonnegative('Cost must be non-negative'),
              notes: z.string().optional(),
              images: z.array(z.string().url('Invalid image URL')).optional(),
            })
          )
          .min(1, 'Each day must have at least one location'),
      })
    )
    .min(1, 'Itinerary must include at least one day'),
});

export * from './validators';

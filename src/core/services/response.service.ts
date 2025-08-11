import type { Context } from 'hono';

// A standard success response structure
const sendSuccess = (c: Context, data: any, message: string = 'Success', statusCode: number = 200) => {
    return c.json({
        success: true,
        message,
        data,
    }, statusCode as any);
};

// A standard error response structure
const sendError = (c: Context, message: string = 'An unexpected error occurred', statusCode: number = 500, details: any = null) => {
    return c.json({
        success: false,
        error: {
            message,
            details,
        },
    }, statusCode as any);
};

// Specific helper for 404 Not Found errors
const sendNotFound = (c: Context, resource: string = 'Resource') => {
    return sendError(c, `${resource} not found.`, 404);
};

// Specific helper for 409 Conflict errors
const sendConflict = (c: Context, message: string) => {
    return sendError(c, message, 409);
};

// Specific helper for 400 Bad Request errors (often for validation)
const sendBadRequest = (c: Context, details: any) => {
    return sendError(c, 'Invalid request data provided.', 400, details);
};


// Export all functions as a single object for easy importing
export const ResponseService = {
    success: sendSuccess,
    error: sendError,
    notFound: sendNotFound,
    conflict: sendConflict,
    badRequest: sendBadRequest,
};

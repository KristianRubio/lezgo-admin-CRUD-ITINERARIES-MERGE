import type { Context, Next } from 'hono';
import { auth } from '../../ib/auth';
import { ResponseService } from '../services/response.service';

/**
 * Middleware to require authentication for protected routes
 */
export const requireAuth = async (c: Context, next: Next) => {
  try {
    // Get session from Better Auth using the raw request
    const session = await auth.api.getSession({
      headers: c.req.raw.headers,
    });

    if (!session) {
      return ResponseService.error(c, 'Authentication required', 401);
    }

    // Add user and session to context for use in controllers
    c.set('user', session.user);
    c.set('session', session.session);
    
    await next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return ResponseService.error(c, 'Authentication failed', 401);
  }
};

/**
 * Middleware to optionally get user info (doesn't require auth)
 */
export const optionalAuth = async (c: Context, next: Next) => {
  try {
    const session = await auth.api.getSession({
      headers: c.req.raw.headers,
    });

    if (session) {
      c.set('user', session.user);
      c.set('session', session.session);
    }
    
    await next();
  } catch (error) {
    // Don't fail if optional auth fails
    console.warn('Optional auth failed:', error);
  }
  
  await next();
};

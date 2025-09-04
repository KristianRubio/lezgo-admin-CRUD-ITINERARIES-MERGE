import { Hono } from 'hono';
import { auth } from '../../ib/auth';

const authRoutes = new Hono();

// Better-auth provides all the authentication endpoints
// This will handle routes like:
// POST /api/auth/sign-in/email
// POST /api/auth/sign-up/email
// POST /api/auth/sign-out
// GET /api/auth/session
// And many more...
authRoutes.on(['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'], '*', (c) => {
  return auth.handler(c.req.raw);
});

export default authRoutes;
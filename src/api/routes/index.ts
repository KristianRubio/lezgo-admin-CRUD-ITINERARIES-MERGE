import { Hono } from 'hono';
import userRoutes from './user.routes';
import authRoutes from './auth.routes';

const apiRoutes = new Hono();

// A simple test route to confirm this file is working
apiRoutes.route('/users', userRoutes);
apiRoutes.route('/auth', authRoutes);

export default apiRoutes;

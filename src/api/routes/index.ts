import { Hono } from 'hono';
import userRoutes from './user.routes';

const apiRoutes = new Hono();

// A simple test route to confirm this file is working
apiRoutes.route('/users', userRoutes);

export default apiRoutes;

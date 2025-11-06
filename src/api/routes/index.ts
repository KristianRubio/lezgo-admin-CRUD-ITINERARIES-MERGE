import { Hono } from 'hono';
import userRoutes from './user.routes';
import authRoutes from './auth.routes';
import itineraryRoutes from './itinerary.routes'; // 

const apiRoutes = new Hono();

// Mount route modules
apiRoutes.route('/users', userRoutes);
apiRoutes.route('/auth', authRoutes);
apiRoutes.route('/itineraries', itineraryRoutes); // 

export default apiRoutes;

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from '../controllers/user.controller';

import { stringIdParamSchema, createUserSchema, paginationQuerySchema } from '../../core/utils';
import { requireAuth } from '../../core/middleware/auth.middleware';

const userRoutes = new Hono();
const updateUserSchema = createUserSchema.partial();

// Apply auth middleware to all routes
// userRoutes.use('*', requireAuth); // COMMENT OUT THIS LINE

// Route to get all users
userRoutes.get('/', zValidator('query', paginationQuerySchema), getUsers);
userRoutes.get('/:id', zValidator('param', stringIdParamSchema), getUserById);
userRoutes.post('/', zValidator('json', createUserSchema), createUser);
userRoutes.patch(
  '/:id',
  zValidator('param', stringIdParamSchema),
  zValidator('json', updateUserSchema),
  updateUser
);
userRoutes.delete('/:id', zValidator('param', stringIdParamSchema), deleteUser);

export default userRoutes;

import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { 
        createUser, 
        getUsers, 
        getUserById, 
        updateUser,
        deleteUser
} from '../controllers/user.controller';

import { numericIdParamSchema, createUserSchema,  paginationQuerySchema } from '../../core/utils';

const userRoutes = new Hono();
const updateUserSchema = createUserSchema.partial();

// Route to get all users
userRoutes.get('/', zValidator('query', paginationQuerySchema), getUsers);
userRoutes.get('/:id', zValidator('param', numericIdParamSchema), getUserById);
userRoutes.post('/', zValidator('json', createUserSchema), createUser);
userRoutes.patch('/:id', zValidator('param', numericIdParamSchema), zValidator('json', updateUserSchema), updateUser);
userRoutes.delete('/:id', zValidator('param', numericIdParamSchema), deleteUser);

export default userRoutes;

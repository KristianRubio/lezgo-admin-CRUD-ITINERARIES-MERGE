import type { Context } from 'hono';
import prisma from '../../config/prisma';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../../core/services/logger.service';
import { paginate } from '../../core/services/pagination.service';
import { ResponseService } from '../../core/services/response.service';

const userPublicSelect = {
    id: true,
    email: true,
    firstname: true,
    lastname: true,
    created_at: true,
    updated_at: true
};

const userDetailedSelect = {
    ...userPublicSelect,
    address: true,
};

/**
 * Create a new user in the database.
 */
export const createUser = async (c: Context) => {
    try {
        const body = await c.req.json();
        // Corrected: use prisma.user (singular)
        const newUser = await prisma.users.create({
            data: {
                firstname: body.firstname,
                lastname: body.lastname,
                email: body.email,
                password: body.password,
                address: body.address,
                email_verified_at: new Date(),
                is_micro: false,
                type: 'student',
                remember_token: '',
                linkedin_id: '',
                facebook_id: '',
                google_id: '',
                default_course_rate: 0.0,
                flat_fee: 0.0,
                min_bid_course: 0.0,
                mdl_ws_token: '',
                mdl_endpoint: '',
                mdl_user_id: ''
            },
        });
        const { password, ...userWithoutPassword } = newUser;
        return ResponseService.success(c, userWithoutPassword, 'User created successfully.', 201);
    } catch (error: unknown) {
        LoggerService.error(error);
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002') {
            const field = (error.meta?.target as string[])?.[0] || 'field';
            return ResponseService.conflict(c, `A user with this ${field} already exists.`);
        }
        const errorMessage = (error instanceof Error) ? error.message : 'An unexpected error occurred.';
        return ResponseService.error(c, 'Failed to create user.', 500, errorMessage);
    }
};

/**
 * Get all users in the database.
 */
export const getUsers = async (c: Context) => {
    try {
        const { page: pageStr, limit: limitStr, search } = c.req.query();

        const page = parseInt(pageStr || '1', 10);
        const limit = parseInt(limitStr || '10', 10);

        const where = search
            ? {
                OR: [
                    { firstname: { contains: search, mode: 'insensitive' } },
                    { lastname: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                ],
            }
            : {};

        const paginatedUsers = await paginate({
            model: prisma.users,
            page,
            limit,
            select: userPublicSelect,
            where,
            orderBy: { created_at: 'desc' }
        });

        return ResponseService.success(c, paginatedUsers, 'Users fetched successfully.');

    } catch (error) {
        console.error(error);
        return ResponseService.error(c, 'Failed to fetch users.');
    }
};

/**
 * Fetch specific user in the database.
 */
export const getUserById = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'), 10);
        const user = await prisma.users.findUnique({
            where: { id },
            select: userDetailedSelect,
        });

        if (!user) {
            return ResponseService.notFound(c, 'User');
        }
        return ResponseService.success(c, user, 'User fetched successfully.');
    } catch (error) {
        console.error(error);
        return ResponseService.error(c, 'Failed to fetch user.');
    }
};

/**
 * Update a user in the database.
 */
export const updateUser = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'), 10);
        const body = await c.req.json();

        const { id: bodyId, email, password, ...updateData } = body;

        const updatedUser = await prisma.users.update({
            where: { id },
            data: updateData,
        });

        const { password: updatedPassword, ...userWithoutPassword } = updatedUser;
        return ResponseService.success(c, userWithoutPassword, 'User updated successfully.');
    } catch (error: unknown) {
        console.error(error);
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            return ResponseService.notFound(c, 'User');
        }
        return ResponseService.error(c, 'Failed to update user.');
    }
};

/**
 * Delete a specific user in the database.
 */
export const deleteUser = async (c: Context) => {
    try {
        const id = parseInt(c.req.param('id'), 10);
        await prisma.users.delete({
            where: { id },
        });
        return ResponseService.success(c, null, 'User deleted successfully.');
    } catch (error: unknown) {
        console.error(error);
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            return ResponseService.notFound(c, 'User');
        }
        return ResponseService.error(c, 'Failed to delete user.');
    }
};

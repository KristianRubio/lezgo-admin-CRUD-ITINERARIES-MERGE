import type { Context } from 'hono';
import { randomUUID } from 'crypto';
import prisma from '../../config/prisma';
import { Prisma } from '@prisma/client';
import { LoggerService } from '../../core/services/logger.service';
import { paginate } from '../../core/services/pagination.service';
import { ResponseService } from '../../core/services/response.service';

const userPublicSelect = {
    id: true,
    email: true,
    name: true,
    emailVerified: true,
    createdAt: true,
    updatedAt: true
};

const userDetailedSelect = {
    ...userPublicSelect,
    image: true,
};

/**
 * Create a new user in the database.
 */
export const createUser = async (c: Context) => {
    try {
        const body = await c.req.json(); // zValidator already validated this body
        const newUser = await prisma.user.create({
            data: {
                id: randomUUID(), // Better Auth uses string IDs
                name: body.name,
                email: body.email,
                emailVerified: body.emailVerified || false,
                image: body.image || null,
            },
        });
        return ResponseService.success(c, newUser, 'User created successfully.', 201);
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
        // Extract validated query parameters (zValidator ensures they're already validated)
        const { page: pageStr, limit: limitStr, search } = c.req.query();
        
        // Since zValidator already validated and transformed, we can safely use these
        const page = parseInt(pageStr || '1', 10);
        const limit = parseInt(limitStr || '10', 10);

        const where = search
            ? {
                OR: [
                    { name: { contains: search, mode: 'insensitive' } },
                    { email: { contains: search, mode: 'insensitive' } },
                ],
            }
            : {};

        const paginatedUsers = await paginate({
            model: prisma.user,
            page,
            limit,
            select: userPublicSelect,
            where,
            orderBy: { createdAt: 'desc' }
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
        const id = c.req.param('id'); // zValidator already validated this is a valid string ID
        const user = await prisma.user.findUnique({
            where: { id },
            select: userDetailedSelect,
        });

        if (!user) {
            return ResponseService.notFound(c, 'User');
        }
        return ResponseService.success(c, user, 'User fetched successfully.');
    } catch (error) {
        LoggerService.error(error);
        return ResponseService.error(c, 'Failed to fetch user.');
    }
};

/**
 * Update a user in the database.
 */
export const updateUser = async (c: Context) => {
    try {
        const id = c.req.param('id'); // zValidator already validated this is a valid string ID
        const body = await c.req.json(); // zValidator already validated this body

        // Remove sensitive fields that shouldn't be updated directly
        const { id: bodyId, ...updateData } = body;

        const updatedUser = await prisma.user.update({
            where: { id },
            data: updateData,
        });

        return ResponseService.success(c, updatedUser, 'User updated successfully.');
    } catch (error: unknown) {
        LoggerService.error(error);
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
        const id = c.req.param('id'); // zValidator already validated this is a valid string ID
        await prisma.user.delete({
            where: { id },
        });
        return ResponseService.success(c, null, 'User deleted successfully.');
    } catch (error: unknown) {
        LoggerService.error(error);
        if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2025') {
            return ResponseService.notFound(c, 'User');
        }
        return ResponseService.error(c, 'Failed to delete user.');
    }
};

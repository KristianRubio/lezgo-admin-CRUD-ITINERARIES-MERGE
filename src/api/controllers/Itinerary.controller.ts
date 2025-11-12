import type { Context } from 'hono';
import prisma from '../../config/prisma';
import { randomUUID } from 'crypto';
import { createItinerarySchema } from '../../core/utils/validators';
import { Prisma } from '@prisma/client';

/**
 * Create a new itinerary
 */
export const createItinerary = async (c: Context) => {
  try {
    const body = await c.req.json();
    const parsed = createItinerarySchema.parse(body);

    const newItinerary = await prisma.itinerary.create({
      data: {
        id: randomUUID(),
        title: parsed.title,
        totalCost: parsed.totalCost || 0,
        days: {
          create: parsed.days.map((day) => ({
            locations: {
              create: day.locations.map((loc) => ({
                locationName: loc.locationName,
                latitude: loc.latitude || 0,
                longitude: loc.longitude || 0,
                cost: loc.cost,
                notes: loc.notes,
                images: loc.images || [],
              })),
            },
          })),
        },
      },
      include: {
        days: {
          include: {
            locations: true,
          },
        },
      },
    });

    return c.json(
      { message: 'Itinerary created successfully.', data: newItinerary },
      201
    );
  } catch (error) {
    console.error(error);
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return c.json({ error: error.message }, 400);
    }
    return c.json({ error: 'Failed to create itinerary.' }, 500);
  }
};

/**
 * Retrieve all itineraries
 */
export const getItineraries = async (c: Context) => {
  try {
    const itineraries = await prisma.itinerary.findMany({
      include: {
        days: {
          include: {
            locations: true,
          },
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return c.json({ data: itineraries });
  } catch (error) {
    console.error(error);
    return c.json({ error: 'Failed to retrieve itineraries.' }, 500);
  }
};

/**
 * Retrieve itinerary by ID
 */
export const getItineraryById = async (c: Context) => {
  try {
    const id = c.req.param('id');
    const itinerary = await prisma.itinerary.findUnique({
      where: { id },
      include: {
        days: {
          include: {
            locations: true,
          },
        },
      },
    });

    if (!itinerary) {
      return c.json({ error: 'Itinerary not found.' }, 404);
    }

    return c.json({ data: itinerary });
  } catch (error) {
    console.error(error);
    return c.json({ error: 'Failed to fetch itinerary.' }, 500);
  }
};

/**
 * Update itinerary
 */
export const updateItinerary = async (c: Context) => {
  try {
    const id = c.req.param('id');
    const body = await c.req.json();

    const updated = await prisma.itinerary.update({
      where: { id },
      data: {
        title: body.title,
        totalCost: body.totalCost,
      },
    });

    return c.json({
      message: 'Itinerary updated successfully.',
      data: updated,
    });
  } catch (error) {
    console.error(error);
    return c.json({ error: 'Failed to update itinerary.' }, 500);
  }
};

/**
 * Delete itinerary
 */
export const deleteItinerary = async (c: Context) => {
  try {
    const id = c.req.param('id');

    await prisma.itinerary.delete({ where: { id } });

    return c.json({ message: 'Itinerary deleted successfully.' });
  } catch (error) {
    console.error(error);
    return c.json({ error: 'Failed to delete itinerary.' }, 500);
  }
};

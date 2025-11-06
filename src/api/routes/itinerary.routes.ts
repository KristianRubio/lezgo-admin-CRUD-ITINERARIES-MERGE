import { Hono } from 'hono';
import {
  createItinerary,
  getItineraries,
  getItineraryById,
  updateItinerary,
  deleteItinerary,
} from '../controllers/Itinerary.controller';

const itineraryRoutes = new Hono();

// CRUD endpoints
itineraryRoutes.get('/', getItineraries);
itineraryRoutes.get('/:id', getItineraryById);
itineraryRoutes.post('/', createItinerary);
itineraryRoutes.put('/:id', updateItinerary);
itineraryRoutes.delete('/:id', deleteItinerary);

export default itineraryRoutes;

import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import env from './config/env';
import apiRoutes from '../src/api/routes';

const app = new Hono().basePath('/api');

// Logging: Log all incoming requests to the console.
app.use('*', logger());

// CORS: Allow cross-origin requests. You can configure this more strictly for production.
app.use('*', cors());

// API Routes Mount all the routes from the /api/routes folder.
app.route('/', apiRoutes);

const rootApp = new Hono();
rootApp.get('/', (c) => {
  return c.text('Welcome to the Skills Intelligence API!');
});

export default {
    port: env.PORT,
    fetch: (req: Request) => {
    const url = new URL(req.url);
    if (url.pathname.startsWith('/api')) {
      return app.fetch(req);
    }
    return rootApp.fetch(req);
  }
};


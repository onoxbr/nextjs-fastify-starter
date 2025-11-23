import Fastify from 'fastify';
import cors from '@fastify/cors';
import dotenv from 'dotenv';

// Import plugins
import dbPlugin from './plugins/db.js';
import authPlugin from './plugins/auth.js';

// Import routes
import meRoutes from './routes/me.js';
import authRoutes from './routes/auth.js';

dotenv.config();

const PORT = parseInt(process.env.PORT || '3001', 10);
const HOST = process.env.HOST || '0.0.0.0';

const fastify = Fastify({
  logger: {
    level: 'warn'
  },
});

await fastify.register(cors, {
  origin: process.env.CLIENT_ORIGIN || "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "X-Requested-With"
  ],
  credentials: true,
  maxAge: 86400
});

await fastify.register(dbPlugin);
await fastify.register(import('@fastify/redis'), {
  url: process.env.REDIS_URL!
});
await fastify.register(authPlugin);

await fastify.register(authRoutes);
await fastify.register(meRoutes);

try {
  await fastify.listen({ port: PORT, host: HOST });
  fastify.log.info(`Server is running on http://${HOST}:${PORT}`);
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}

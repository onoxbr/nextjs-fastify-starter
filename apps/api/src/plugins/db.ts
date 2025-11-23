import fastifyPlugin from 'fastify-plugin';
import { FastifyPluginAsync } from 'fastify';
import { db } from '../db/index.js';

declare module 'fastify' {
  interface FastifyInstance {
    db: typeof db;
  }
}

const dbPlugin: FastifyPluginAsync = async (fastify) => {
  fastify.decorate('db', db);

  fastify.log.info('Database plugin registered');
};

export default fastifyPlugin(dbPlugin);

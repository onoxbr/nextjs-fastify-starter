import { FastifyPluginAsync } from 'fastify';

const meRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/me', {
    onRequest: [fastify.authenticate]
  }, async (request, reply) => {
    return {
      user: request.user
    };
  });
};

export default meRoutes;

import { FastifyPluginAsync } from 'fastify';
import { auth } from '../lib/auth.js';

const authRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.all('/api/auth/*', async (request, reply) => {
    try {
      const protocol = request.protocol;
      const hostname = request.hostname;
      const url = new URL(request.url, `${protocol}://${hostname}`);

      const headers = new Headers();
      Object.entries(request.headers).forEach(([key, value]) => {
        if (value) {
          if (Array.isArray(value)) {
            value.forEach(v => headers.append(key, v));
          } else {
            headers.append(key, value.toString());
          }
        }
      });

      const req = new Request(url.toString(), {
        method: request.method,
        headers,
        body: request.body ? JSON.stringify(request.body) : undefined,
      });

      const response = await auth.handler(req);

      reply.status(response.status);
      response.headers.forEach((value, key) => reply.header(key, value));

      const responseBody = response.body ? await response.text() : null;

      if (responseBody !== null) {
        try {
          return JSON.parse(responseBody);
        } catch {
          return responseBody;
        }
      }
      return undefined;

    } catch (error) {
      fastify.log.error(error);
      reply.status(500).send({
        error: "Internal authentication error",
        code: "AUTH_FAILURE"
      });
    }
  });
};

export default authRoutes;

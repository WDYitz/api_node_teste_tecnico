import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";

export const apiInfoController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/",
    {
      schema: {
        tags: ["API Information"],
        summary: "Informações sobre a API",
      },
    },
    async (_request, reply) => {
      return reply.send({
        apiInfo: {
          name: "API REST - Node.js com Fastify",
          version: "1.0.0",
          description:
            "API REST construída com Node.js, Fastify, Prisma e PostgreSQL",
          documentation: "/docs",
          resources: [
            {
              name: "users",
              uri: "/users",
              description: "Gerenciamento de usuários",
            },
            {
              name: "tasks",
              uri: "/tasks",
              description: "Gerenciamento de tarefas",
            },
          ],
        },
      });
    }
  );
};

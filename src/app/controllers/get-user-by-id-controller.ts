import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { UserNotFoundError } from "@/app/use-cases/errors/users-errors";
import { getUserByIdUseCase } from "@/app/use-cases/get-user-by-id-use-case";

export const getUserByIdController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/users/:id",
    {
      schema: {
        tags: ["Users"],
        summary: "Get user by id",
        description: "Endpoint to get a user by id",
        params: z.object({ id: z.string().uuid() }),
        response: {
          200: z.object({
            user: z.object({
              id: z.string().uuid(),
              name: z.string(),
              email: z.string(),
            }),
          }),
          404: z.object({ message: z.string() }),
          500: z.object({ message: z.string(), error: z.unknown() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;
      try {
        const { user } = await getUserByIdUseCase(id);
        return reply.status(200).send({ user });
      } catch (error) {
        if (error instanceof UserNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        return reply
          .status(500)
          .send({ message: "Something went wrong", error });
      }
    }
  );
};

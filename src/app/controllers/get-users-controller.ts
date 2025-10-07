import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { UsersNotFoundError } from "@/app/use-cases/errors/users-errors";
import { getUsersUseCase } from "@/app/use-cases/get-users-use-case";

export const getUsersController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/users",
    {
      schema: {
        tags: ["Users"],
        summary: "Get all users",
        description: "Endpoint to get all users",
        response: {
          200: z.object({
            users: z.array(
              z.object({ id: z.string(), name: z.string(), email: z.string() })
            ),
          }),
          404: z.object({ message: z.string() }),
          500: z.object({ message: z.string(), error: z.unknown() }),
        },
      },
    },
    async (_request, reply) => {
      try {
        const { users } = await getUsersUseCase();
        return reply.status(200).send({ users });
      } catch (error) {
        if (error instanceof UsersNotFoundError) {
          return reply.status(404).send({ message: error.message });
        } else {
          return reply
            .status(500)
            .send({ message: "Something went wrong", error });
        }
      }
    }
  );
};

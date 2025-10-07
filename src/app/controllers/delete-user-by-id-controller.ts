import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { deleteUserByIdUseCase } from "@/app/use-cases/delete-user-by-id-use-case";
import { UserNotFoundError } from "@/app/use-cases/errors/users-errors";

export const deleteUserByIdController: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    "/users/:id",
    {
      schema: {
        tags: ["Users"],
        summary: "Delete user by id",
        description: "Endpoint to delete a user by id",
        params: z.object({ id: z.uuid() }),
        response: {
          204: z.object({
            message: z.string(),
          }),
          400: z.object({ message: z.string() }),
          404: z.object({ message: z.string() }),
          500: z.object({ message: z.string(), error: z.unknown() }),
        },
      },
    },
    async (request, reply) => {
      const { id } = request.params;

      try {
        await deleteUserByIdUseCase(id);
        return reply.status(204).send({ message: "User deleted successfully" });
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

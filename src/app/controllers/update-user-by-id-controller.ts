import { userSchema } from "@/infra/validations/user-schema";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { UserNotFoundError } from "@/app/use-cases/errors/users-errors";
import { updateUserByIdUseCase } from "@/app/use-cases/update-user-by-id-use-case";

export const updateUserByIdController: FastifyPluginAsyncZod = async (app) => {
  app.put(
    "/users/:id",
    {
      schema: {
        tags: ["Users"],
        summary: "Update user by id",
        description: "Endpoint to update a user by id",
        params: z.object({ id: z.uuid() }),
        body: z.object({
          name: z.string().optional(),
          email: z.email().optional(),
        }),
        response: {
          200: z.object({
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
      const { name, email } = userSchema.parse(request.body);

      if (!name || !email || email.length === 0) {
        return reply.status(400).send({
          message: "At least one of 'name' or 'email' must be provided",
        });
      }

      try {
        await updateUserByIdUseCase({ id, name, email });
        return reply.status(200).send({ message: "User updated successfully" });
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

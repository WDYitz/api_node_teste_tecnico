import { userSchema } from "@/infra/validations/user-schema";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { createUserUseCase } from "@/app/use-cases/create-user-use-case";
import { UserAlreadyExistsError } from "@/app/use-cases/errors/users-errors";

export const createUserController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    "/users",
    {
      schema: {
        tags: ["Users"],
        summary: "Create a new user",
        description: "Endpoint to create a new user",
        body: userSchema,
        response: {
          201: z.object({ message: z.string() }),
          400: z.object({ message: z.string() }),
          409: z.object({ message: z.string() }),
          500: z.object({ message: z.string(), error: z.unknown() }),
        },
      },
    },
    async (request, reply) => {
      const { name, email } = userSchema.parse(request.body);

      if (!name || !email) {
        return reply
          .status(400)
          .send({ message: "Name and email are required" });
      }

      try {
        await createUserUseCase({ name, email });
        return reply.status(201).send({ message: "User created successfully" });
      } catch (error) {
        if (error instanceof UserAlreadyExistsError) {
          return reply.status(409).send({ message: error.message });
        }
        return reply
          .status(500)
          .send({ message: "Something went wrong", error });
      }
    }
  );
};

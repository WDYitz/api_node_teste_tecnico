import { taskSchema } from "@/infra/validations/task-schema";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { createTaskUseCase } from "@/app/use-cases/create-task-use-case";
import { TaskAlreadyExistsError } from "@/app/use-cases/errors/tasks-errors";
import { Prisma } from "@prisma/client";

export const createTaskController: FastifyPluginAsyncZod = async (app) => {
  app.post(
    "/tasks",
    {
      schema: {
        tags: ["Tasks"],
        summary: "Create a new task",
        description: "Endpoint to create a new task",
        body: taskSchema,
        response: {
          201: z.object({ message: z.string() }),
          400: z.object({ message: z.string() }),
          409: z.object({ message: z.string() }),
          500: z.object({ message: z.string(), error: z.unknown() }),
        },
      },
    },
    async (request, reply) => {
      const { title, description, email } = taskSchema.parse(request.body);

      if (!title || !description || !email) {
        return reply
          .status(400)
          .send({ message: "Title, description, and email are required" });
      }

      try {
        await createTaskUseCase({ title, description, email });
        return reply.status(201).send({ message: "Task created successfully" });
      } catch (error) {
        if (error instanceof TaskAlreadyExistsError) {
          return reply.status(409).send({ message: error.message });
        } 
        return reply
          .status(500)
          .send({ message: "Something went wrong", error });
      }
    }
  );
};

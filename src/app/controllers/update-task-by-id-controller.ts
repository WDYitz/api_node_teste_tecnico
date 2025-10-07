import { taskSchema } from "@/infra/validations/task-schema";
import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { TaskNotFoundError } from "@/app/use-cases/errors/tasks-errors";
import { updateTaskByIdUseCase } from "@/app/use-cases/update-task-by-id-use-case";

export const updateTaskByIdController: FastifyPluginAsyncZod = async (app) => {
  app.put(
    "/tasks/:id",
    {
      schema: {
        tags: ["Tasks"],
        summary: "Update task by id",
        description: "Endpoint to update a task by id",
        params: z.object({ id: z.uuid() }),
        body: taskSchema,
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
      const { title, description, status } = taskSchema.parse(request.body);

      if (!title && !description && !status) {
        return reply.status(400).send({
          message: "At least one of 'title', 'description' or 'status' must be provided",
        });
      }

      try {
        await updateTaskByIdUseCase({ id, title, description, status });
        return reply.status(200).send({ message: "Task updated successfully" });
      } catch (error) {
        if (error instanceof TaskNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        return reply
          .status(500)
          .send({ message: "Something went wrong", error });
      }
    }
  );
};

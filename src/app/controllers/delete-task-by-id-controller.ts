import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { deleteTaskByIdUseCase } from "@/app/use-cases/delete-task-by-id-use-case";
import { TaskNotFoundError } from "@/app/use-cases/errors/tasks-errors";

export const deleteTaskByIdController: FastifyPluginAsyncZod = async (app) => {
  app.delete(
    "/tasks/:id",
    {
      schema: {
        tags: ["Tasks"],
        summary: "Delete task by id",
        description: "Endpoint to delete a task by id",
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

      if(!id) {
        return reply.status(400).send({ message: "Task id is required" });
      }

      try {
        await deleteTaskByIdUseCase(id);
        return reply.status(204).send({ message: "Task deleted successfully" });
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

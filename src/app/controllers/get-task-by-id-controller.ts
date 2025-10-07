import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { TaskNotFoundError } from "@/app/use-cases/errors/tasks-errors";
import { getTaskByIdUseCase } from "@/app/use-cases/get-task-by-id-use-case";

export const getTaskByIdController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/tasks/:id",
    {
      schema: {
        tags: ["Tasks"],
        summary: "Get task by id",
        description: "Endpoint to get a task by id",
        params: z.object({ id: z.string().uuid() }),
        response: {
          200: z.object({
            task: z.object({
              id: z.string().uuid(),
              title: z.string(),
              description: z.string(),
              user: z.object({ name: z.string() }),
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
        const { task } = await getTaskByIdUseCase(id);
        return reply.status(200).send({ task });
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

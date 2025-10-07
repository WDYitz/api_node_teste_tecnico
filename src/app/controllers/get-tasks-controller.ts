import { FastifyPluginAsyncZod } from "fastify-type-provider-zod";
import z from "zod";
import { TasksNotFoundError } from "@/app/use-cases/errors/tasks-errors";
import { getTasksUseCase } from "@/app/use-cases/get-tasks-use-case";

export const getTasksController: FastifyPluginAsyncZod = async (app) => {
  app.get(
    "/tasks",
    {
      schema: {
        tags: ["Tasks"],
        summary: "Get all tasks",
        description: "Endpoint to get all tasks",
        response: {
          200: z.object({
            tasks: z.array(
              z.object({
                id: z.string(),
                title: z.string(),
                description: z.string(),
                status: z.enum(["PENDING", "DONE"]),
                user: z.object({ name: z.string() }),
              })
            ),
          }),
          404: z.object({ message: z.string() }),
          500: z.object({ message: z.string(), error: z.unknown() }),
        },
      },
    },
    async (_request, reply) => {
      try {
        const { tasks } = await getTasksUseCase();
        return reply.status(200).send({ tasks });
      } catch (error) {
        if (error instanceof TasksNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        return reply
          .status(500)
          .send({ message: "Something went wrong", error });
      }
    }
  );
};

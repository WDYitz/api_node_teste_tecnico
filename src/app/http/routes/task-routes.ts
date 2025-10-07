import { createTaskController } from "@/app/controllers/create-task-controller";
import { getTasksController } from "@/app/controllers/get-tasks-controller";
import { getTaskByIdController } from "@/app/controllers/get-task-by-id-controller";
import { updateTaskByIdController } from "@/app/controllers/update-task-by-id-controller";
import { deleteTaskByIdController } from "@/app/controllers/delete-task-by-id-controller";
import { FastifyInstance } from "fastify";

// ALL ROUTES FOR TASKS

export const taskRoutes = (app: FastifyInstance) => {
  app.register(createTaskController);
  app.register(getTaskByIdController);
  app.register(getTasksController);
  app.register(updateTaskByIdController);
  app.register(deleteTaskByIdController);
};

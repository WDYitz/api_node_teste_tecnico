import { db } from "@/infra/database/db";
import { TasksNotFoundError } from "./errors/tasks-errors";

export const getTasksUseCase = async () => {
  const tasks = await db.task.findMany({
    include: {
      user: {
        select: {
          name: true,
        }
      },
    },
  });

  if (!tasks || tasks.length === 0) {
    throw new TasksNotFoundError();
  }
  
  return { tasks };
};

import { db } from "@/infra/database/db";
import { TaskNotFoundError } from "./errors/tasks-errors";

export const deleteTaskByIdUseCase = async (id: string) => {
  const taskExists = await db.task.findFirst({
    where: { id },
  });

  if (!taskExists) {
    throw new TaskNotFoundError();
  }

  await db.task.delete({
    where: { id },
  });
};

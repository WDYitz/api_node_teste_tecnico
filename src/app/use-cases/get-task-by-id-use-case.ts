import { db } from "@/infra/database/db";
import { UUID } from "node:crypto";
import { TaskNotFoundError } from "./errors/tasks-errors";

export const getTaskByIdUseCase = async (id: string) => {
  const task = await db.task.findFirst({
    where: { id },
    include: {
      user: {
        select: {
          name: true,
        },
      },
    },
  });

  if (!task) {
    throw new TaskNotFoundError();
  }

  return { task };
};

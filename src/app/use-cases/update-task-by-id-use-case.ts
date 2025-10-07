import { db } from "@/infra/database/db";
import { TaskWithIdType } from "@/infra/validations/task-schema";
import { UserNotFoundError } from "./errors/users-errors";

export const updateTaskByIdUseCase = async ({
  id,
  title,
  description,
  status,
}: TaskWithIdType) => {
  const taskExists = await db.task.findFirst({
    where: { id },
  });

  if (!taskExists) {
    throw new UserNotFoundError();
  }

  await db.task.update({
    where: { id },
    data: {
      title,
      description,
      status,
    },
  });
};

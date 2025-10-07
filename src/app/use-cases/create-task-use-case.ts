import { db } from "@/infra/database/db";
import { TaskType } from "@/infra/validations/task-schema";
import { TaskAlreadyExistsError } from "./errors/tasks-errors";

type TaskWithUserEmail = TaskType & { email: string };

export const createTaskUseCase = async ({
  title,
  description,
  email,
}: TaskWithUserEmail) => {
  const taskAlreadyExists = await db.task.findFirst({
    where: {
      title: {
        contains: title,
        mode: "insensitive",
      },
    },
  });

  if (taskAlreadyExists) {
    throw new TaskAlreadyExistsError();
  }

  await db.task.create({
    data: {
      title,
      description,
      user: {
        connect: {
          email,
        },
      },
    },
  });
};

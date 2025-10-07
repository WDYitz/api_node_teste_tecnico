import { db } from "@/infra/database/db";
import { UUID } from "crypto";
import { UserNotFoundError } from "./errors/users-errors";

export const deleteUserByIdUseCase = async (id: string) => {
  const userExists = await db.user.findFirst({
    where: { id },
  });

  if (!userExists) {
    throw new UserNotFoundError();
  }

  await db.user.delete({
    where: { id },
  });
};

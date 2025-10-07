import { db } from "@/infra/database/db";
import { UUID } from "node:crypto";
import { UserNotFoundError } from "./errors/users-errors";
import { ZodUUID } from "zod";

export const getUserByIdUseCase = async (id: string) => {
  const user = await db.user.findFirst({
    where: { id },
  });

  if (!user) {
    throw new UserNotFoundError();
  }

  return { user };
};

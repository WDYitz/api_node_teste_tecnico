import { db } from "@/infra/database/db";
import { UsersNotFoundError } from "./errors/users-errors";

export const getUsersUseCase = async () => {
  const users = await db.user.findMany();

  if (!users || users.length === 0) {
    throw new UsersNotFoundError();
  }

  return { users };
};

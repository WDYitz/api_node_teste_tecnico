import { db } from "@/infra/database/db";
import { UserType } from "@/infra/validations/user-schema";
import { UserAlreadyExistsError } from "./errors/users-errors";

export const createUserUseCase = async ({ email, name }: UserType) => {
  const userAlreadyExists = await db.user.findUnique({
    where: { email },
  });

  if (userAlreadyExists) {
    throw new UserAlreadyExistsError();
  }

  await db.user.create({
    data: {
      name,
      email,
    },
  });
};

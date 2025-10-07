import { db } from "@/infra/database/db";
import { userSchema } from "@/infra/validations/user-schema";
import z from "zod";
import { UserNotFoundError } from "./errors/users-errors";

type UserWithId = z.infer<typeof userSchema> & { id: string };

export const updateUserByIdUseCase = async ({
  id,
  name,
  email,
}: UserWithId) => {
  const userExists = await db.user.findFirst({
    where: { id },
  });

  if (!userExists) {
    throw new UserNotFoundError();
  }

  await db.user.update({
    where: { id },
    data: {
      name,
      email,
    },
  });
};

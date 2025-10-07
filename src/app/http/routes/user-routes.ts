import { createUserController } from "@/app/controllers/create-user-controller";
import { deleteUserByIdController } from "@/app/controllers/delete-user-by-id-controller";
import { getUserByIdController } from "@/app/controllers/get-user-by-id-controller";
import { getUsersController } from "@/app/controllers/get-users-controller";
import { updateUserByIdController } from "@/app/controllers/update-user-by-id-controller";
import { FastifyInstance } from "fastify";

// ALL ROUTES FOR USERS

export const userRoutes = (app: FastifyInstance) => {
  app.register(createUserController);
  app.register(getUsersController);
  app.register(getUserByIdController);
  app.register(updateUserByIdController);
  app.register(deleteUserByIdController);
};

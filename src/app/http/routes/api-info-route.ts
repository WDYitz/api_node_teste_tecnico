import { apiInfoController } from "@/app/controllers/api-info-controller";
import { FastifyInstance } from "fastify";

export const apiInfoRoute = (app: FastifyInstance) => {
  app.register(apiInfoController);
};

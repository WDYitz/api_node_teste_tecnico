import fastifyCors from "@fastify/cors";
import fastifySwagger from "@fastify/swagger";
import fastify from "fastify";
import scalarAPIReference from "@scalar/fastify-api-reference";
import {
  jsonSchemaTransform,
  serializerCompiler,
  validatorCompiler,
  ZodTypeProvider,
} from "fastify-type-provider-zod";
import { env } from "@/infra/validations/env";
import { userRoutes } from "./routes/user-routes";
import { taskRoutes } from "./routes/task-routes";
import { apiInfoRoute } from "./routes/api-info-route";

const app = fastify().withTypeProvider<ZodTypeProvider>();

app.setSerializerCompiler(serializerCompiler);
app.setValidatorCompiler(validatorCompiler);

app.register(fastifyCors, { origin: "*" });

if (env.NODE_ENV === "development") {
  app.register(fastifySwagger, {
    openapi: {
      info: {
        title: "🧪 Teste Técnico – Estagiário Back-End (Node.js + TypeScript)",
        description: "API REST simples para gerenciar usuários e tarefas.",
        version: "1.0.0",
      },
    },
    transform: jsonSchemaTransform,
  });

  app.register(scalarAPIReference, {
    routePrefix: "/docs",
  });
}

app.register(userRoutes);
app.register(taskRoutes);
app.register(apiInfoRoute);

app.listen({ port: env.PORT }, () => {
  console.log(`🚀 Server is running on ${env.BASE_URL}`);
});

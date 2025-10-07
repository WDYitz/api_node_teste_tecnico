import z from "zod";

// STATUS OPTIONAL POR CONTA DO USER NAO PRECISAR INFORMAR O STATUS NA CRIACAO DA TASK, O STATUS É 'PENDENTE' POR PADRAO NO BANCO DE DADOS

// Schema for task validation
export const taskSchema = z.object({
  title: z
    .string()
    .min(3, { message: "Title must be at least 3 characters long" })
    .max(70, { message: "Title must be at most 70 characters long" }),
  description: z
    .string()
    .min(10, { message: "Description must be at least 10 characters long" })
    .max(200, { message: "Description must be at most 200 characters long" }),
  status: z.enum(["PENDING", "DONE"]).default("PENDING").optional(),
  email: z.string().email({ message: "Invalid email address" }).optional(),
});

// For creating tasks
export type TaskType = z.infer<typeof taskSchema>;

// For updating tasks (includes id)
export type TaskWithIdType = TaskType & { id: string };

// For returning tasks with user email
export type TaskWithUserEmailType = TaskType & { email: string };

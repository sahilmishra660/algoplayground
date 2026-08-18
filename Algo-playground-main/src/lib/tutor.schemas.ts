import { z } from "zod";

export const explainAlgorithmInput = z.object({
  name: z.string().min(1).max(120),
  category: z.string().min(1).max(60),
  summary: z.string().min(1).max(600),
});

export const senseChatInput = z.object({
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(4000),
      }),
    )
    .min(1)
    .max(30),
  algorithm: z.string().min(1).max(120).nullable(),
});

export type SenseMessage = z.infer<typeof senseChatInput>["messages"][number];
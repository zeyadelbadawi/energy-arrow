import { z } from "zod";

export const subjects = ["tender", "prequalification", "project", "domo", "other"] as const;
export type Subject = (typeof subjects)[number];

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  company: z.string().trim().max(160).optional().default(""),
  phone: z
    .string()
    .trim()
    .max(40)
    .regex(/^[+\d][\d\s()-]{6,}$/),
  email: z.email().max(200),
  subject: z.enum(subjects),
  division: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().min(10).max(4000),
  lang: z.enum(["ar", "en"]),
});

export type ContactInput = z.infer<typeof contactSchema>;

export type ContactState =
  | { status: "idle" }
  | { status: "ok" }
  | { status: "invalid"; fields: string[]; values: Record<string, string> }
  | { status: "error"; values: Record<string, string> };

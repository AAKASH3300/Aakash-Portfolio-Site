import * as z from "zod";

export const resumeRequestSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  recaptchaToken: z.string().optional(),
});

export type ResumeRequestData = z.infer<typeof resumeRequestSchema>;

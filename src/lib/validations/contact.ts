import * as z from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, {
    message: "Name must be at least 2 characters.",
  }),
  email: z.string().email({
    message: "Please enter a valid email address.",
  }),
  subject: z.enum(["Project Inquiry", "Job Opportunity", "Collaboration", "General"]),
  message: z.string().min(20, {
    message: "Message must be at least 20 characters.",
  }),
  recaptchaToken: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

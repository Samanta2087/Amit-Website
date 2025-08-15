"use server";

import { z } from "zod";

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Name must be at least 2 characters." }),
  email: z.string().email({ message: "Please enter a valid email." }),
  message: z.string().min(10, { message: "Message must be at least 10 characters." }),
  newsletter: z.boolean().optional(),
});

export type ContactFormState = {
  message: string;
  status: "idle" | "success" | "error";
  errors?: {
    name?: string[];
    email?: string[];
    message?: string[];
  };
};

export async function submitContactForm(
  prevState: ContactFormState,
  formData: FormData
): Promise<ContactFormState> {
  const validatedFields = contactFormSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
    newsletter: formData.get("newsletter") === "on",
  });

  if (!validatedFields.success) {
    return {
      message: "Please correct the errors below.",
      status: "error",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  // Simulate an API call
  await new Promise((resolve) => setTimeout(resolve, 1000));
  
  console.log("Form data submitted:", validatedFields.data);

  return {
    message: "Thank you! Your message has been sent.",
    status: "success",
  };
}

"use server"

import { z } from "zod"

interface FormState {
  message: string
  errors?: {
    [key: string]: string[] | undefined
  }
}

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.string().email("Invalid email address."),
  message: z.string().min(10, "Message must be at least 10 characters."),
})

export async function submitContactForm(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawFormData = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  }

  const validatedFields = contactFormSchema.safeParse(rawFormData)

  if (!validatedFields.success) {
    return {
      message: "Invalid fields.",
      errors: validatedFields.error.flatten().fieldErrors,
    }
  }

  // In a real application, you would send this data to an email service (e.g., Resend, SendGrid)
  // or save it to a database.
  console.log("Contact form submitted:", validatedFields.data)

  // Simulate a delay
  await new Promise((resolve) => setTimeout(resolve, 1000))

  return { message: "Success! Your message has been sent.", errors: {} }
}

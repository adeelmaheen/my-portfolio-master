"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { useActionState } from "react"
import { useFormStatus } from "react-dom"
import { submitContactForm } from "@/actions/contact-form-action"
import { Mail, Phone, MapPin } from "lucide-react"

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <Button
      type="submit"
      disabled={pending}
      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold py-3 rounded-lg shadow-md transition-all duration-300 ease-in-out transform hover:scale-[1.01]"
    >
      {pending ? "Sending..." : "Send Message"}
    </Button>
  )
}

export default function ContactSection() {
  const initialState = { message: "", errors: {} }
  const [state, formAction] = useActionState(submitContactForm, initialState)

  return (
    <section id="contact" className="py-16 md:py-24 bg-muted text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-gradient-primary-secondary"
        >
          Get In Touch
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6 text-lg text-foreground/80"
          >
            <p>
              Have a project in mind or just want to say hello? Feel free to reach out! I&apos;m always open to new
              opportunities and collaborations.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Mail className="w-6 h-6 text-primary" />
                <span>john.doe@example.com</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-6 h-6 text-primary" />
                <span>+1 (123) 456-7890</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" />
                <span>New York, NY, USA</span>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form action={formAction} className="space-y-6 bg-card p-8 rounded-lg shadow-lg">
              <div>
                <Label htmlFor="name">Name</Label>
                <Input id="name" name="name" placeholder="Your Name" className="mt-1" />
                {state?.errors?.name && <p className="text-destructive text-sm mt-1">{state.errors.name}</p>}
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" name="email" type="email" placeholder="Your Email" className="mt-1" />
                {state?.errors?.email && <p className="text-destructive text-sm mt-1">{state.errors.email}</p>}
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" name="message" placeholder="Your Message" rows={5} className="mt-1" />
                {state?.errors?.message && <p className="text-destructive text-sm mt-1">{state.errors.message}</p>}
              </div>
              <SubmitButton />
              {state?.message && state.message !== "Validation Error" && (
                <p className="text-green-500 text-center mt-4">{state.message}</p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

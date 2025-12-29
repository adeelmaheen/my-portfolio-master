"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Menu } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import { SocialLinks } from "@/components/social-links"
import { motion } from "framer-motion"

export function MobileNav() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Tech Stack", href: "#tech-stack" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Contact", href: "#contact" },
  ]

  const itemVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="h-6 w-6" />
          <span className="sr-only">Toggle navigation menu</span>
        </Button>
      </SheetTrigger>
      <SheetContent
        side="right"
        className="flex flex-col bg-background/95 backdrop-blur-lg" // Added backdrop-blur for modern look
      >
        <motion.nav
          initial="hidden"
          animate="visible"
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.07, // Stagger animation for links
              },
            },
          }}
          className="grid gap-6 py-6 text-xl font-medium" // Increased font size and gap
        >
          {navLinks.map((link) => (
            <motion.div key={link.name} variants={itemVariants}>
              <Link
                href={link.href}
                className="block px-4 py-2 text-foreground hover:text-primary transition-colors duration-200 rounded-md hover:bg-muted" // Improved link styling
                onClick={() => setIsOpen(false)} // Close sheet on link click
              >
                {link.name}
              </Link>
            </motion.div>
          ))}
        </motion.nav>
        <div className="mt-auto flex flex-col items-center gap-6 p-6 border-t">
          <ThemeToggle />
          <SocialLinks />
        </div>
      </SheetContent>
    </Sheet>
  )
}

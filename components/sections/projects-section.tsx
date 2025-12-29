"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"

const projects = [
  {
    id: 1,
    title: "E-commerce Platform",
    description: "A full-featured e-commerce solution with secure payment gateway and admin dashboard.",
    image: "/placeholder.svg?height=300&width=500",
    techStack: ["Next.js", "React", "Tailwind CSS", "Stripe", "PostgreSQL"],
    link: "#",
  },
  {
    id: 2,
    title: "Task Management App",
    description: "An intuitive task management application for individuals and teams.",
    image: "/placeholder.svg?height=300&width=500",
    techStack: ["React", "Node.js", "Express", "MongoDB", "Socket.io"],
    link: "#",
  },
  {
    id: 3,
    title: "Personal Blog",
    description: "A minimalist blog platform with markdown support and commenting system.",
    image: "/placeholder.svg?height=300&width=500",
    techStack: ["Next.js", "MDX", "GraphQL", "Apollo Client"],
    link: "#",
  },
  {
    id: 4,
    title: "Real-time Chat Application",
    description: "A real-time chat application with user authentication and group chat features.",
    image: "/placeholder.svg?height=300&width=500",
    techStack: ["React", "Firebase", "WebSockets", "TypeScript"],
    link: "#",
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-16 md:py-24 bg-muted text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-gradient-primary-secondary"
        >
          My Projects
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full flex flex-col overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  width={500}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <CardHeader>
                  <CardTitle className="text-xl font-semibold">{project.title}</CardTitle>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech, techIndex) => (
                      <Badge
                        key={techIndex}
                        variant="secondary"
                        className="bg-secondary/10 text-secondary-foreground/80 dark:bg-secondary/20 dark:text-secondary-foreground/90"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Link href={project.link} className="text-primary hover:underline font-medium" prefetch={false}>
                    View Project &rarr;
                  </Link>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

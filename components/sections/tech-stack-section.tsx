"use client"

import { motion } from "framer-motion"
import {
  Code,
  Database,
  Layout,
  Server,
  GitBranch,
  Cloud,
  Monitor,
  Terminal,
  Package,
  Bot,
  Mic,
  Volume2,
  Sparkles,
  Zap,
  Move,
  Palette,
  Globe,
  Users,
  LinkIcon,
  CloudCog,
} from "lucide-react"

const techStack = [
  { name: "Next.js", icon: Layout },
  { name: "React", icon: Code },
  { name: "Tailwind CSS", icon: Monitor },
  { name: "HTML5", icon: Code },
  { name: "CSS3", icon: Monitor },
  { name: "JavaScript", icon: Terminal }, // Separated
  { name: "TypeScript", icon: Terminal }, // Separated
  { name: "Python", icon: Terminal },
  { name: "Git", icon: GitBranch },
  { name: "Docker", icon: Package },
  { name: "REST API", icon: Cloud },
  { name: "FastAPI", icon: Server },
  { name: "MySQL", icon: Database },
  { name: "SQLite", icon: Database },
  { name: "PostgreSQL", icon: Database },
  { name: "Google Cloud Platform", icon: CloudCog }, // Added
  { name: "OpenAI", icon: Bot },
  { name: "Whisper (STT)", icon: Mic },
  { name: "TTS", icon: Volume2 },
  { name: "Generative AI", icon: Sparkles },
  { name: "Automation", icon: Zap },
  { name: "Node.js", icon: Server },
  { name: "Framer Motion", icon: Move },
  { name: "Shadcn/UI", icon: Palette },
  { name: "Axios", icon: Globe },
  { name: "CrewAI", icon: Users },
  { name: "LangChain", icon: LinkIcon },
  { name: "Agents-SDK", icon: Bot },
]

export default function TechStackSection() {
  return (
    <section id="tech-stack" className="py-16 md:py-24 bg-muted text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-gradient-primary-secondary"
        >
          My Tech Stack
        </motion.h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-8 justify-items-center">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="flex flex-col items-center p-4 bg-card rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 w-full max-w-[150px] aspect-square justify-center"
            >
              <tech.icon size={48} className="mb-3 text-primary" />
              <p className="text-center font-medium text-sm">{tech.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

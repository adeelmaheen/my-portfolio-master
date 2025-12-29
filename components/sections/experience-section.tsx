"use client"

import { motion } from "framer-motion"
import { Briefcase, CalendarDays, MapPin } from "lucide-react"

const experiences = [
  {
    id: 1,
    title: "Senior Full-stack Developer",
    company: "Tech Solutions Inc.",
    duration: "Jan 2022 - Present",
    location: "San Francisco, CA",
    description:
      "Led development of scalable web applications, mentored junior developers, and optimized database performance.",
  },
  {
    id: 2,
    title: "Full-stack Developer",
    company: "Web Innovators LLC",
    duration: "Mar 2019 - Dec 2021",
    location: "Austin, TX",
    description: "Developed and maintained client-side and server-side applications, integrated third-party APIs.",
  },
  {
    id: 3,
    title: "Junior Web Developer",
    company: "Startup X",
    duration: "Jul 2018 - Feb 2019",
    location: "Remote",
    description: "Assisted in front-end development, bug fixing, and learned best practices in agile environment.",
  },
]

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-16 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-gradient-primary-secondary"
        >
          My Experience
        </motion.h2>
        <div className="relative max-w-3xl mx-auto">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-muted-foreground/20 dark:bg-muted-foreground/50 rounded-full hidden md:block" />
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex items-center w-full mb-8 ${index % 2 === 0 ? "md:flex-row-reverse" : "md:flex-row"}`}
            >
              <div className="w-full md:w-1/2 p-4 md:p-8">
                <div
                  className={`bg-card p-6 rounded-lg shadow-md ${index % 2 === 0 ? "md:ml-auto md:text-right" : "md:mr-auto md:text-left"}`}
                >
                  <h3 className="text-xl font-semibold text-primary flex items-center gap-2 mb-2">
                    <Briefcase className="w-5 h-5" /> {exp.title}
                  </h3>
                  <p className="text-lg font-medium text-foreground/80 mb-1">{exp.company}</p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-2">
                    <CalendarDays className="w-4 h-4" /> {exp.duration}
                  </p>
                  <p className="text-sm text-muted-foreground flex items-center gap-1 mb-4">
                    <MapPin className="w-4 h-4" /> {exp.location}
                  </p>
                  <p className="text-foreground/70">{exp.description}</p>
                </div>
              </div>
              <div className="hidden md:block w-1/2 flex justify-center">
                <div className="w-4 h-4 bg-primary rounded-full border-2 border-background" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

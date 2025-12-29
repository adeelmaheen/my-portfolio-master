"use client"

import { motion } from "framer-motion"
import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-background text-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-3xl sm:text-4xl md:text-5xl font-bold text-center mb-12 text-gradient-primary-secondary"
        >
          About Me
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex justify-center"
          >
            <Image
              src="/placeholder.svg?height=400&width=400"
              alt="About Me"
              width={400}
              height={400}
              className="rounded-full object-cover aspect-square shadow-lg"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 text-lg text-foreground/80"
          >
            <p>
              Hello! I&apos;m John Doe, a dedicated full-stack developer with a passion for building beautiful and functional
              web applications. With over 5 years of experience in the industry, I specialize in creating robust and
              scalable solutions using modern technologies.
            </p>
            <p>
              My journey in web development started with a curiosity for how things work on the internet, which quickly
              evolved into a deep love for crafting digital experiences. I thrive on solving complex problems and
              continuously learning new technologies to stay at the forefront of the ever-evolving web landscape.
            </p>
            <p>
              When I&apos;m not coding, you can find me exploring new hiking trails, experimenting with photography, or
              diving into a good book. I believe in a balanced life and bringing creativity into every aspect of my
              work.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

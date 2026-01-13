"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Smartphone, Brain, Database, Sparkles } from "lucide-react"

const technologies = [
  {
    name: "Flutter",
    description: "Cross-platform",
    icon: Smartphone,
  },
  {
    name: "Google Gemini",
    description: "AI Powered",
    icon: Brain,
  },
  {
    name: "Python/Pandas",
    description: "ML Pipeline",
    icon: Sparkles,
  },
  {
    name: "SQLite",
    description: "Offline-first",
    icon: Database,
  },
]

export function TechStack() {
  return (
    <section id="technology" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Built with Cutting-Edge Tech
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Leveraging the latest technologies to deliver a powerful, reliable solution.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {technologies.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="glass hover:shadow-xl transition-all group h-full">
                <CardContent className="p-6 lg:p-8 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <tech.icon className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg lg:text-xl font-bold text-foreground mb-1">{tech.name}</h3>
                    <p className="text-sm text-foreground/70">{tech.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

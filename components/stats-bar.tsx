"use client"

import { motion } from "framer-motion"
import { MapPin, Leaf, TrendingUp, Cloud } from "lucide-react"

const stats = [
  { icon: MapPin, label: "64 Districts Covered", value: "64" },
  { icon: Leaf, label: "155+ Crops Supported", value: "155+" },
  { icon: TrendingUp, label: "95% Prediction Accuracy", value: "95%" },
  { icon: Cloud, label: "Real-time Weather", value: "Live" },
]

export function StatsBar() {
  return (
    <section className="py-12 lg:py-16 border-y border-border/50 backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center space-y-3"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl lg:text-3xl font-bold text-foreground">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

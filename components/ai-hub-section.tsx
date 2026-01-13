"use client"

import { motion } from "framer-motion"
import { Brain, Sparkles, Database, MessageCircle, Zap } from "lucide-react"
import Image from "next/image"

const aiFeatures = [
  {
    icon: MessageCircle,
    title: "Natural Language Q&A",
    description: "Ask anything about crops, soil, or weather in Bangla or English",
  },
  {
    icon: Database,
    title: "RAG-Enhanced Responses",
    description: "Retrieval-Augmented Generation for accurate crop-specific answers",
  },
  {
    icon: Zap,
    title: "SQL-Powered Queries",
    description: "Real-time database queries for instant statistics",
  },
]

export function AIHubSection() {
  return (
    <section id="ai-hub" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-24"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--ai-accent)]/20 text-[var(--ai-accent)] mb-6">
            <Brain className="w-4 h-4" />
            <span className="text-sm font-semibold">Powered by Google Gemini 2.5</span>
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            AI Hub - Your Intelligent{" "}
            <span className="bg-gradient-to-r from-[var(--ai-accent)] to-[var(--ai-purple)] bg-clip-text text-transparent">
              Agricultural Assistant
            </span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            RAG-enhanced conversational AI that understands your farming needs and delivers actionable insights from
            comprehensive agricultural data.
          </p>
        </motion.div>

        {/* AI Hub Feature - Image Left, Text Right */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
        >
          {/* Image Container - Left */}
          <div className="relative max-w-lg mx-auto lg:mx-0">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-[var(--ai-accent)]/30">
              <Image
                src="/ai_hub.png"
                alt="AI Hub Interface"
                width={500}
                height={400}
                className="w-full h-auto object-contain"
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--ai-accent)]/20 to-[var(--ai-purple)]/20 pointer-events-none" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-gradient-to-r from-[var(--ai-accent)] to-[var(--ai-purple)] shadow-lg">
              <div className="flex items-center gap-2 text-white">
                <Sparkles className="w-4 h-4" />
                <span className="text-sm font-semibold">AI Powered</span>
              </div>
            </div>
          </div>

          {/* Text Content - Right */}
          <div className="space-y-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-[var(--ai-accent)] to-[var(--ai-purple)] shadow-lg">
              <Brain className="w-8 h-8 text-white" />
            </div>

            <div className="space-y-4">
              <h3 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                Ask Anything About Agriculture
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                "Which crop did best in 2023-24?" • "What are the yield statistics for Boro rice?" • "Best irrigation
                practices for Aman rice?" — Get instant, data-backed answers.
              </p>
            </div>

            {/* AI Feature Pills */}
            <div className="space-y-4">
              {aiFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-background/50 border border-border/50 hover:border-[var(--ai-accent)]/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--ai-accent)]/20 flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-5 h-5 text-[var(--ai-accent)]" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{feature.title}</h4>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

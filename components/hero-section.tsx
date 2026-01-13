"use client"

import { Button } from "@/components/ui/button"
import { Zap, Smartphone } from "lucide-react"
import { motion } from "framer-motion"
import Image from "next/image"
import { LINKS } from "@/lib/constants"

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8 text-center lg:text-left"
          >
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-foreground leading-tight text-balance">
                Empowering Bangladesh's Agriculture with <span className="text-primary">AI</span>
              </h1>
              <p className="text-lg lg:text-xl text-muted-foreground leading-relaxed text-pretty max-w-2xl mx-auto lg:mx-0">
                The all-in-one platform for farmers combining RAG-powered AI chat, disease scanning, and ML yield
                predictions.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button
                size="lg"
                className="text-base font-semibold bg-primary hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all animate-pulse"
                asChild
              >
                <a href={LINKS.WEB_DEMO} target="_blank" rel="noopener noreferrer">
                  <Zap className="w-5 h-5 mr-2" />
                  Launch Web Demo
                </a>
              </Button>
              <Button size="lg" variant="outline" className="text-base font-semibold border-2 bg-transparent" asChild>
                <a href={LINKS.APK_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                  <Smartphone className="w-5 h-5 mr-2" />
                  Get Android App
                </a>
              </Button>
            </div>
          </motion.div>

          {/* Right - Phone Mockup */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative hidden lg:flex justify-center items-center"
          >
            <div className="relative w-full max-w-md mx-auto">
              <Image
                src="/home.png"
                alt="AgriBase Dashboard"
                width={400}
                height={600}
                className="w-full h-auto object-contain rounded-3xl ring-8 ring-primary/50 shadow-2xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

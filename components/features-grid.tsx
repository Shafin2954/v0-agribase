"use client"

import { motion } from "framer-motion"
import {
  MessageSquare,
  BarChart3,
  LineChart,
  Camera,
  Calculator,
  MapPin,
  Layers,
  Filter,
  MousePointer,
} from "lucide-react"
import Image from "next/image"

const features = [
  {
    title: "Ask Agri-AI",
    description:
      "RAG-enhanced chatbot powered by Gemini 2.5. Ask about crops, soil, or weather in Bangla or English. Get instant answers backed by comprehensive agricultural data across 64 districts.",
    icon: MessageSquare,
    gradient: "from-[var(--ai-accent)] to-[var(--ai-purple)]",
    mediaType: "video" as const,
    mediaSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/pred2-1moTn9nZK4YhYdqBHdrGSKoZ4P6tEK.mp4",
  },
  {
    title: "Data Analytics & Visualization",
    description:
      "Interactive charts powered by Syncfusion for deep insights into crop performance, distribution, and trends. Explore comprehensive analytics across rice varieties, pulses, oilseeds, fibre crops, spices, fruits, vegetables, and sugar crops.",
    icon: BarChart3,
    gradient: "from-primary to-secondary",
    mediaType: "image" as const,
    mediaSrc: "/graph.png",
  },
  {
    title: "ML-Powered Yield Predictions",
    description:
      "Forecasting production using ARIMA, Bayesian Ridge Regression, Grey Model GM(1,1), and Holt's Linear Trend models. Get 95% confidence intervals and district-wise yield rankings for informed planning.",
    icon: LineChart,
    gradient: "from-secondary to-primary",
    mediaType: "video" as const,
    mediaSrc: "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bot-jFMtcVpAaLQxTWTbFCfaP9iYTFdD87.mp4",
  },
]

const mapFeatures = [
  {
    icon: Layers,
    title: "Color-coded Heatmaps",
    description: "Production intensity visualization",
  },
  {
    icon: MousePointer,
    title: "Tap to Explore",
    description: "District-level crop statistics",
  },
  {
    icon: Filter,
    title: "Year-wise Filtering",
    description: "Historical data comparison",
  },
]

const bottomCards = [
  {
    title: "Disease Scanner",
    description:
      "Detect leaf blight, pests, and 6+ crop diseases instantly using your camera. Advanced computer vision models identify diseases in real-time with treatment recommendations and severity assessment.",
    icon: Camera,
    gradient: "from-secondary to-primary",
  },
  {
    title: "Smart Calculators",
    description:
      "Fertilizer NPK ratio recommendations with application schedules, and seed rate calculations with germination adjustments. Supports Hectare, Bigha, Acre, and Decimal units.",
    icon: Calculator,
    gradient: "from-primary to-secondary",
  },
]

export function FeaturesGrid() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-background">
      <div className="container mx-auto px-4 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-24"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Comprehensive Agricultural Intelligence
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Everything you need to make informed farming decisions, all in one place.
          </p>
        </motion.div>

        {/* Alternating Feature Sections - increased spacing from space-y-20/32 to space-y-48/64 */}
        <div className="space-y-48 lg:space-y-64 px-4 lg:px-12">
          {features.map((feature, index) => {
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
              >
                {/* Image/Video Container */}
                <div className={`relative max-w-lg mx-auto lg:mx-0 ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                    {feature.mediaType === "video" && feature.mediaSrc ? (
                      <video
                        src={feature.mediaSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-auto object-contain max-h-[500px]"
                      />
                    ) : feature.mediaType === "image" && feature.mediaSrc ? (
                      <Image
                        src={feature.mediaSrc || "/placeholder.svg"}
                        alt={feature.title}
                        width={500}
                        height={400}
                        className="w-full h-auto object-contain"
                      />
                    ) : null}
                    {/* Gradient overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-10 pointer-events-none`}
                    />
                  </div>
                </div>

                {/* Text Content */}
                <div className={`space-y-6 ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                  <div
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br ${feature.gradient} shadow-lg`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">{feature.title}</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed text-pretty">{feature.description}</p>
                  </div>
                </div>
              </motion.div>
            )
          })}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center"
          >
            {/* Image Container - Left (even index pattern) */}
            <div className="relative lg:order-1 max-w-lg mx-auto lg:mx-0">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/50">
                <Image
                  src="/map.png"
                  alt="Interactive Bangladesh Map"
                  width={500}
                  height={400}
                  className="w-full h-auto object-contain"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 pointer-events-none" />
              </div>
              {/* Floating badge */}
              <div className="absolute -bottom-4 -right-4 px-4 py-2 rounded-xl bg-primary shadow-lg">
                <div className="flex items-center gap-2 text-primary-foreground">
                  <MapPin className="w-4 h-4" />
                  <span className="text-sm font-semibold">64 Districts</span>
                </div>
              </div>
            </div>

            {/* Text Content - Right */}
            <div className="space-y-6 lg:order-2">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-primary to-secondary shadow-lg">
                <MapPin className="w-8 h-8 text-white" />
              </div>

              <div className="space-y-4">
                <h3 className="text-3xl lg:text-4xl font-bold text-foreground text-balance">
                  Interactive Bangladesh Map
                </h3>
                <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
                  Geographic data visualization across all 64 districts with production heatmaps and tap-to-explore
                  functionality. Localized insights for Aman, Boro, and Aus rice varieties plus 155+ crops.
                </p>
              </div>

              {/* Map Feature List */}
              <div className="space-y-4 pt-2">
                {mapFeatures.map((feature, index) => (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/30 border border-border/50 hover:border-primary/50 transition-colors"
                  >
                    <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-5 h-5 text-primary" />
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

        <div className="mt-48 lg:mt-64 grid md:grid-cols-2 gap-6 lg:gap-8 px-4 lg:px-12">
          {bottomCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className="p-8 rounded-2xl bg-muted/30 border border-border/50 hover:border-primary/50 transition-all"
            >
              <div
                className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${card.gradient} shadow-lg mb-6`}
              >
                <card.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{card.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

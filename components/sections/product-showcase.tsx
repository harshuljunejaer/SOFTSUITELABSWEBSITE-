"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap } from "lucide-react"
import { useRef, useState, Suspense } from "react"
import dynamic from "next/dynamic"

const AIChipWidget = dynamic(
  () => import("@/components/product-3d-widgets").then((mod) => ({ default: mod.AIChipWidget })),
  { ssr: false }
)
const RobotWidget = dynamic(
  () => import("@/components/product-3d-widgets").then((mod) => ({ default: mod.RobotWidget })),
  { ssr: false }
)
const IoTGlobeWidget = dynamic(
  () => import("@/components/product-3d-widgets").then((mod) => ({ default: mod.IoTGlobeWidget })),
  { ssr: false }
)

const products = [
  {
    id: "ai-starter",
    name: "AI Starter Kit",
    tagline: "Your first step into artificial intelligence",
    description:
      "Learn machine learning fundamentals through interactive projects. Build image classifiers, voice assistants, and predictive models.",
    features: [
      "Pre-configured development board",
      "10+ guided AI projects",
      "Real-time feedback sensors",
    ],
    gradient: "from-[#3b9eff] to-[#2980cc]",
    glowColor: "#3b9eff",
    widget: "ai",
  },
  {
    id: "robotics-builder",
    name: "Robotics Builder Kit",
    tagline: "Engineer your first autonomous machine",
    description:
      "From simple mechanisms to complex autonomous systems. Master motors, sensors, and control algorithms hands-on.",
    features: [
      "Modular robot chassis",
      "6 programmable motors",
      "Obstacle & line sensors",
    ],
    gradient: "from-[#6d5bfa] to-[#4a3bc0]",
    glowColor: "#6d5bfa",
    widget: "robot",
  },
  {
    id: "iot-explorer",
    name: "IoT Explorer Kit",
    tagline: "Connect the physical and digital worlds",
    description:
      "Create smart devices that sense, communicate, and respond. Learn networking, data transmission, and cloud connectivity.",
    features: [
      "WiFi-enabled microcontroller",
      "Environmental sensors suite",
      "Cloud dashboard access",
    ],
    gradient: "from-[#3dc89b] to-[#2da87e]",
    glowColor: "#3dc89b",
    widget: "iot",
  },
]

export function ProductShowcase() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <section id="kits" className="relative bg-background py-32 lg:py-40">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-[#6d5bfa]/[0.02] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={cn(
            "mx-auto max-w-3xl text-center transition-all duration-700",
            headerVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <p className="text-sm font-semibold uppercase tracking-widest text-[#3b9eff]">
            Learning Kits
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Everything needed to{" "}
            <span className="bg-gradient-to-r from-[#3b9eff] to-[#3dc89b] bg-clip-text text-transparent">start building</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Curated hardware, guided curriculum, and real-world projects. Each
            kit is designed for progressive skill building.
          </p>
        </div>

        {/* Products Grid */}
        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div
          className={cn(
            "mt-16 text-center transition-all duration-700 delay-500",
            headerVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <Button
            variant="outline"
            className="group rounded-full border-[#1c1c2c] bg-transparent px-6 text-foreground transition-all hover:scale-[1.04] hover:border-[#3b9eff]/40 hover:bg-[#3b9eff]/5"
          >
            Compare All Kits
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function ProductCard({
  product,
  index,
}: {
  product: (typeof products)[0]
  index: number
}) {
  const [cardRef, cardVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.15,
  })
  const tiltRef = useRef<HTMLDivElement>(null)
  const [tiltStyle, setTiltStyle] = useState({})

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!tiltRef.current) return
    const rect = tiltRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateX = (y - 0.5) * -8
    const rotateY = (x - 0.5) * 8

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`,
      transition: "transform 0.1s ease",
    })
  }

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)",
      transition: "transform 0.5s ease",
    })
  }

  const Widget = product.widget === "ai" ? AIChipWidget : product.widget === "robot" ? RobotWidget : IoTGlobeWidget

  return (
    <div
      ref={(el) => {
        if (cardRef && typeof cardRef === "object") {
          (cardRef as React.MutableRefObject<HTMLDivElement | null>).current = el
        }
        (tiltRef as React.MutableRefObject<HTMLDivElement | null>).current = el
      }}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-3xl glow-border",
        cardVisible ? "opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{
        ...tiltStyle,
        transitionDelay: `${index * 150}ms`,
        transitionProperty: "opacity, translate",
        transitionDuration: "700ms",
        background: "linear-gradient(135deg, rgba(18,18,26,0.9), rgba(18,18,26,0.7))",
        backdropFilter: "blur(10px)",
        border: `1px solid ${product.glowColor}15`,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* 3D Widget at the top of the card */}
      <div className="relative border-b border-[#1c1c2c]" style={{ background: `radial-gradient(ellipse at center, ${product.glowColor}08, transparent)` }}>
        <Suspense fallback={
          <div className="h-[280px] flex items-center justify-center">
            <div className="h-8 w-8 rounded-full border-2 border-t-transparent animate-spin" style={{ borderColor: `${product.glowColor}40`, borderTopColor: "transparent" }} />
          </div>
        }>
          <Widget />
        </Suspense>
      </div>

      {/* Content */}
      <div className="p-8 lg:p-10 flex-1 flex flex-col">
        <h3 className="text-2xl font-extrabold text-foreground">
          {product.name}
        </h3>
        <p className="mt-1 text-sm font-semibold" style={{ color: product.glowColor }}>{product.tagline}</p>
        <p className="mt-4 text-base leading-relaxed text-muted-foreground">
          {product.description}
        </p>

        {/* Features */}
        <ul className="mt-6 space-y-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex items-center gap-3 text-sm text-muted-foreground">
              <Zap className="h-4 w-4 flex-shrink-0" style={{ color: product.glowColor }} />
              {feature}
            </li>
          ))}
        </ul>

        {/* Action */}
        <div className="mt-auto pt-8">
          <Button
            className="w-full rounded-full font-bold text-base transition-all hover:scale-[1.03] h-12"
            style={{
              background: `linear-gradient(135deg, ${product.glowColor}, ${product.glowColor}aa)`,
              color: "#0a0a0f",
              boxShadow: `0 0 20px ${product.glowColor}30`,
            }}
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  )
}


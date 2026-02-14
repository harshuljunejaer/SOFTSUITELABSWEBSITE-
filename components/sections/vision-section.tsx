"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Lightbulb, Wrench, Rocket } from "lucide-react"
import { Suspense } from "react"
import dynamic from "next/dynamic"

const Vision3DScene = dynamic(
  () => import("@/components/vision-3d-scene").then((mod) => ({ default: mod.Vision3DScene })),
  { ssr: false }
)

const pillars = [
  {
    icon: Lightbulb,
    title: "Future Skills First",
    description:
      "We prioritize the skills that matter for tomorrow—critical thinking, computational logic, and creative problem-solving.",
    color: "#3dc89b",
  },
  {
    icon: Wrench,
    title: "Learning by Doing",
    description:
      "Every concept is taught through hands-on projects. Students build real, working prototypes from day one.",
    color: "#3b9eff",
  },
  {
    icon: Rocket,
    title: "Curious to Creator",
    description:
      "We transform natural curiosity into technical capability, guiding students from their first circuit to original innovations.",
    color: "#c850a0",
  },
]

export function VisionSection() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <section id="about" className="relative bg-secondary py-32 lg:py-40 overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-[#6d5bfa]/[0.03] blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#3b9eff]/[0.02] blur-[100px]" />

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
            Our Philosophy
          </p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Education designed for the{" "}
            <span className="bg-gradient-to-r from-[#3b9eff] to-[#6d5bfa] bg-clip-text text-transparent">
              age of AI
            </span>
          </h2>
        </div>

        {/* 3D Scene */}
        <div
          className={cn(
            "mt-12 transition-all duration-1000",
            headerVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
          )}
        >
          <Suspense fallback={
            <div className="h-[400px] flex items-center justify-center">
              <div className="h-10 w-10 rounded-full border-2 border-[#6d5bfa] border-t-transparent animate-spin" />
            </div>
          }>
            <Vision3DScene />
          </Suspense>
        </div>

        {/* Pillars Grid */}
        <div className="mt-8 grid gap-8 md:grid-cols-3">
          {pillars.map((pillar, index) => (
            <PillarCard key={pillar.title} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}

function PillarCard({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[0]
  index: number
}) {
  const [cardRef, cardVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative rounded-2xl glass p-8 transition-all duration-700 hover:-translate-y-1 glow-border shimmer-sweep",
        cardVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Icon */}
      <div
        className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform group-hover:scale-110"
        style={{
          background: `linear-gradient(135deg, ${pillar.color}20, ${pillar.color}05)`,
          border: `1px solid ${pillar.color}20`,
          boxShadow: `0 0 20px ${pillar.color}10`,
        }}
      >
        <pillar.icon className="h-6 w-6" style={{ color: pillar.color }} />
      </div>

      <h3 className="text-xl font-bold text-foreground">{pillar.title}</h3>
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        {pillar.description}
      </p>

      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-8 right-8 h-[2px] rounded-full opacity-0 transition-opacity group-hover:opacity-100"
        style={{
          background: `linear-gradient(90deg, transparent, ${pillar.color}, transparent)`,
          boxShadow: `0 0 10px ${pillar.color}40`,
        }}
      />
    </div>
  )
}


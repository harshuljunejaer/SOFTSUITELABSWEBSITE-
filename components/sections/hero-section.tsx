"use client"

import { useEffect, useState, Suspense } from "react"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"
import { TypingAnimation } from "@/components/typing-animation"

const HeroScene = dynamic(
  () => import("@/components/hero-3d-scene").then((mod) => ({ default: mod.HeroScene })),
  { ssr: false }
)

export function HeroSection() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-background">
      {/* 3D Scene Background */}
      <Suspense fallback={null}>
        <HeroScene />
      </Suspense>

      {/* Gradient overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-background/80 via-background/40 to-background/80 z-[1]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-background to-transparent z-[1]" />
      <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-background/50 to-transparent z-[1]" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-32 text-center lg:px-8">
        {/* Badge */}
        <div
          className={cn(
            "mb-8 inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm text-muted-foreground transition-all duration-700",
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          )}
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#3dc89b] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#3dc89b]" />
          </span>
          Now enrolling for Summer 2026
        </div>

        {/* Main Headline */}
        <h1
          className={cn(
            "text-5xl font-extrabold leading-[1.05] tracking-tight text-foreground transition-all duration-700 delay-100 sm:text-6xl md:text-7xl lg:text-8xl",
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <span className="text-balance">Building Tomorrow{"'"}s</span>
          <br />
          <span
            className="inline-block bg-clip-text text-transparent"
            style={{
              backgroundImage: "linear-gradient(135deg, #3b9eff, #6d5bfa, #c850a0, #3b9eff)",
              backgroundSize: "300% 300%",
              animation: "gradient-shift 4s ease infinite",
            }}
          >
            <TypingAnimation
              words={["Innovators", "AI Builders", "Roboticists", "IoT Creators"]}
              typingSpeed={80}
              deletingSpeed={50}
              pauseTime={2500}
            />
          </span>
        </h1>

        {/* Subheadline */}
        <p
          className={cn(
            "mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-muted-foreground/90 transition-all duration-700 delay-200 md:text-xl",
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          Hands-on AI, Robotics, and IoT education for students in Grades 6-10.
          Learn by building real projects that shape the future.
        </p>

        {/* CTA Buttons */}
        <div
          className={cn(
            "mt-12 flex flex-col items-center justify-center gap-4 transition-all duration-700 delay-300 sm:flex-row",
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          <Button
            size="lg"
            className="group rounded-full px-8 text-lg font-bold transition-all hover:scale-[1.05] h-14"
            style={{
              background: "linear-gradient(135deg, #3b9eff, #6d5bfa)",
              color: "#0a0a0f",
              boxShadow: "0 0 30px rgba(0,212,255,0.35), 0 0 60px rgba(123,97,255,0.2)",
            }}
          >
            Explore Programs
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-[#2a2a3a] bg-transparent px-8 text-lg text-foreground transition-all hover:scale-[1.05] hover:border-[#3b9eff]/50 hover:bg-[#3b9eff]/5 h-14"
          >
            View Kits
          </Button>
        </div>

        {/* Trust indicators */}
        <div
          className={cn(
            "mt-20 flex flex-wrap items-center justify-center gap-8 text-sm text-muted-foreground transition-all duration-700 delay-500 md:gap-14",
            isLoaded ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
          )}
        >
          {[
            { value: "500+", label: "Students Taught" },
            { value: "50+", label: "Schools Partnered" },
            { value: "95%", label: "Parent Satisfaction" },
          ].map((stat, i) => (
            <div key={stat.label} className="flex items-center gap-2">
              {i > 0 && <div className="hidden sm:block h-8 w-px bg-[#1c1c2c] mr-6" />}
              <span className="text-3xl font-extrabold text-foreground">{stat.value}</span>
              <span className="text-sm">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        className={cn(
          "absolute bottom-10 left-1/2 -translate-x-1/2 transition-all duration-700 delay-700 z-10",
          isLoaded ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        )}
      >
        <div className="flex flex-col items-center gap-2 text-muted-foreground">
          <span className="text-xs tracking-widest uppercase">Scroll to explore</span>
          <div
            className="h-12 w-px animate-pulse"
            style={{ background: "linear-gradient(to bottom, #3b9eff, transparent)" }}
          />
        </div>
      </div>
    </section>
  )
}


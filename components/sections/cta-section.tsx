"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { Suspense } from "react"
import dynamic from "next/dynamic"

const CTA3DScene = dynamic(
  () => import("@/components/cta-3d-scene").then((mod) => ({ default: mod.CTA3DScene })),
  { ssr: false }
)

export function CTASection() {
  const [sectionRef, sectionVisible] = useScrollAnimation<HTMLElement>({
    threshold: 0.3,
  })

  return (
    <section
      ref={sectionRef}
      className="relative py-32 lg:py-40 overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #060609 0%, #0a0f1a 50%, #060609 100%)",
      }}
    >
      {/* 3D Background */}
      <Suspense fallback={null}>
        <CTA3DScene />
      </Suspense>

      {/* Gradient overlays for readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#060609]/60 via-transparent to-[#060609]/60 z-[1]" />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] z-[1]"
        style={{
          backgroundImage: `linear-gradient(to right, #3b9eff 1px, transparent 1px),
                           linear-gradient(to bottom, #3b9eff 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8 z-10">
        {/* Main content */}
        <div
          className={cn(
            "transition-all duration-700",
            sectionVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <h2 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl text-balance">
            Ready to{" "}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: "linear-gradient(135deg, #3b9eff, #6d5bfa, #c850a0)",
                backgroundSize: "200% 200%",
                animation: "gradient-shift 3s ease infinite",
              }}
            >
              build the future
            </span>
            ?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-gray-300">
            Join thousands of students who are learning to create, innovate, and
            lead in the age of AI. Your journey starts with a single step.
          </p>
        </div>

        {/* CTA Buttons */}
        <div
          className={cn(
            "mt-12 flex flex-col items-center justify-center gap-4 transition-all duration-700 delay-200 sm:flex-row",
            sectionVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <Button
            size="lg"
            className="group rounded-full px-10 text-lg font-bold transition-all hover:scale-[1.05] h-14"
            style={{
              background: "linear-gradient(135deg, #3b9eff, #6d5bfa)",
              color: "#0a0a0f",
              boxShadow: "0 0 40px rgba(0,212,255,0.4), 0 0 80px rgba(123,97,255,0.2)",
            }}
          >
            Start Learning Today
            <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="rounded-full border-gray-600 bg-transparent px-10 text-lg text-white transition-all hover:scale-[1.05] hover:border-[#3b9eff]/50 hover:bg-[#3b9eff]/5 h-14"
          >
            Schedule a Demo
          </Button>
        </div>

        {/* Additional info */}
        <p
          className={cn(
            "mt-8 text-sm text-gray-500 transition-all duration-700 delay-300",
            sectionVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-4 opacity-0"
          )}
        >
          No commitment required. Explore our programs at your own pace.
        </p>
      </div>
    </section>
  )
}


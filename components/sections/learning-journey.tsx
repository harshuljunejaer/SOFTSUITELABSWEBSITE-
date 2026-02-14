"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Sparkles, Code, Trophy } from "lucide-react"

const journeySteps = [
  {
    stage: "Beginner",
    title: "Discover & Explore",
    description:
      "Start with fundamentals through guided, hands-on projects. No prior experience needed—just curiosity and enthusiasm.",
    skills: ["Basic circuits", "Block coding", "Simple sensors"],
    icon: Sparkles,
    gradient: "from-[#3dc89b] to-[#2da87e]",
    glowColor: "#3dc89b",
  },
  {
    stage: "Builder",
    title: "Create & Iterate",
    description:
      "Apply foundational knowledge to build increasingly complex projects. Learn to debug, optimize, and think like an engineer.",
    skills: ["Text-based coding", "System integration", "Project planning"],
    icon: Code,
    gradient: "from-[#3b9eff] to-[#6d5bfa]",
    glowColor: "#3b9eff",
  },
  {
    stage: "Innovator",
    title: "Design & Lead",
    description:
      "Tackle open-ended challenges and create original solutions. Mentor others and prepare for competitive showcases.",
    skills: ["Original design", "Team leadership", "Technical presentation"],
    icon: Trophy,
    gradient: "from-[#c850a0] to-[#ff6b35]",
    glowColor: "#c850a0",
  },
]

export function LearningJourney() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <section
      id="journey"
      className="relative bg-secondary py-32 lg:py-40 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#3b9eff]/[0.03] blur-[100px]" />
      </div>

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
            Learning Path
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            A journey from{" "}
            <span className="bg-gradient-to-r from-[#3dc89b] via-[#3b9eff] to-[#c850a0] bg-clip-text text-transparent">
              curious to creator
            </span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            Our progressive curriculum meets students where they are and guides
            them to where they want to be.
          </p>
        </div>

        {/* Journey Timeline */}
        <div className="mt-20 relative">
          {/* Connection line - desktop */}
          <div
            className="absolute left-0 right-0 top-[72px] hidden h-[2px] lg:block"
            style={{
              background: "linear-gradient(90deg, #3dc89b, #3b9eff, #c850a0)",
              boxShadow: "0 0 10px rgba(0,212,255,0.3)",
            }}
          />

          {/* Animated dots on the line */}
          <div className="absolute left-0 right-0 top-[71px] hidden lg:block">
            <div
              className="h-[4px] w-[4px] rounded-full bg-white absolute"
              style={{
                animation: "shimmer 3s linear infinite",
                boxShadow: "0 0 6px #3b9eff",
                left: "16.5%",
              }}
            />
            <div
              className="h-[4px] w-[4px] rounded-full bg-white absolute"
              style={{
                animation: "shimmer 3s linear infinite 1s",
                boxShadow: "0 0 6px #6d5bfa",
                left: "50%",
              }}
            />
            <div
              className="h-[4px] w-[4px] rounded-full bg-white absolute"
              style={{
                animation: "shimmer 3s linear infinite 2s",
                boxShadow: "0 0 6px #c850a0",
                left: "83.5%",
              }}
            />
          </div>

          <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
            {journeySteps.map((step, index) => (
              <JourneyStep key={step.stage} step={step} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function JourneyStep({
  step,
  index,
}: {
  step: (typeof journeySteps)[0]
  index: number
}) {
  const [stepRef, stepVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <div
      ref={stepRef}
      className={cn(
        "relative flex flex-col transition-all duration-700",
        stepVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Step indicator */}
      <div className="mb-8 flex items-center gap-4">
        <div
          className={cn(
            "relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl text-background shadow-lg transition-all duration-300 hover:scale-110 bg-gradient-to-br",
            step.gradient
          )}
          style={{
            boxShadow: `0 0 20px ${step.glowColor}40`,
          }}
        >
          <step.icon className="h-6 w-6" />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Stage {index + 1}
          </p>
          <p className="text-lg font-bold text-foreground">{step.stage}</p>
        </div>
      </div>

      {/* Content Card */}
      <div className="flex-1 rounded-2xl glass p-8 transition-all duration-300 hover:shadow-lg glow-border">
        <h3 className="text-xl font-bold text-foreground">{step.title}</h3>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {step.description}
        </p>

        {/* Skills */}
        <div className="mt-6">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-3">
            Key Skills
          </p>
          <div className="flex flex-wrap gap-2">
            {step.skills.map((skill) => (
              <span
                key={skill}
                className="inline-flex rounded-full border border-[#1c1c2c] bg-background/50 px-3 py-1 text-xs font-medium text-foreground transition-colors hover:border-[#3b9eff]/30 hover:bg-[#3b9eff]/5"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}


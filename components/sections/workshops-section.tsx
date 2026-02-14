"use client"

import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Clock, Users, ArrowRight, Calendar, Zap, GraduationCap } from "lucide-react"

const programs = [
  {
    id: "weekend-workshop",
    type: "Workshop",
    name: "Weekend AI Fundamentals",
    duration: "2 days",
    capacity: "12 students",
    outcome: "Build a working image classifier",
    description:
      "Intensive weekend sessions covering AI basics, neural networks, and hands-on model training.",
    featured: false,
    icon: Zap,
    accent: "#3b9eff",
  },
  {
    id: "robotics-bootcamp",
    type: "Bootcamp",
    name: "Robotics Engineering",
    duration: "4 weeks",
    capacity: "15 students",
    outcome: "Design and build an autonomous robot",
    description:
      "Deep dive into mechanical systems, sensors, and control algorithms. Culminates in a robot competition.",
    featured: true,
    icon: GraduationCap,
    accent: "#6d5bfa",
  },
  {
    id: "iot-workshop",
    type: "Workshop",
    name: "Smart Home IoT",
    duration: "3 days",
    capacity: "10 students",
    outcome: "Create a connected smart device",
    description:
      "Learn networking, sensors, and cloud connectivity by building your own smart home gadget.",
    featured: false,
    icon: Zap,
    accent: "#3dc89b",
  },
  {
    id: "summer-intensive",
    type: "Summer Program",
    name: "Innovation Lab",
    duration: "6 weeks",
    capacity: "20 students",
    outcome: "Complete a portfolio-ready capstone project",
    description:
      "Our flagship summer experience combining AI, robotics, and IoT into one comprehensive program.",
    featured: true,
    icon: Calendar,
    accent: "#c850a0",
  },
]

export function WorkshopsSection() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <section id="programs" className="relative bg-background py-32 lg:py-40">
      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full bg-[#3b9eff]/[0.02] blur-[100px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full bg-[#6d5bfa]/[0.02] blur-[100px]" />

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
            Programs
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Learn at your{" "}
            <span className="bg-gradient-to-r from-[#6d5bfa] to-[#c850a0] bg-clip-text text-transparent">own pace</span>
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
            From weekend workshops to summer intensives, find the perfect
            program for your schedule and goals.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="mt-20 grid gap-6 md:grid-cols-2">
          {programs.map((program, index) => (
            <ProgramCard key={program.id} program={program} index={index} />
          ))}
        </div>

        {/* Schedule CTA */}
        <div
          className={cn(
            "mt-16 text-center transition-all duration-700 delay-500",
            headerVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-8 opacity-0"
          )}
        >
          <Button
            size="lg"
            className="group rounded-full px-8 font-semibold transition-all hover:scale-[1.04]"
            style={{
              background: "linear-gradient(135deg, #3b9eff, #6d5bfa)",
              color: "#0a0a0f",
              boxShadow: "0 0 20px rgba(0,212,255,0.2)",
            }}
          >
            View Full Schedule
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        </div>
      </div>
    </section>
  )
}

function ProgramCard({
  program,
  index,
}: {
  program: (typeof programs)[0]
  index: number
}) {
  const [cardRef, cardVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.15,
  })

  return (
    <div
      ref={cardRef}
      className={cn(
        "group relative overflow-hidden rounded-2xl glass glow-border p-8 transition-all duration-700 hover:-translate-y-1",
        program.featured && "border-[1px]",
        cardVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{
        transitionDelay: `${index * 100}ms`,
        borderColor: program.featured ? `${program.accent}20` : undefined,
      }}
    >
      {/* Featured badge */}
      {program.featured && (
        <div className="absolute right-6 top-6">
          <span
            className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
            style={{
              background: `${program.accent}15`,
              color: program.accent,
              boxShadow: `0 0 10px ${program.accent}20`,
            }}
          >
            <span
              className="mr-1.5 h-1.5 w-1.5 rounded-full"
              style={{
                background: program.accent,
                animation: "pulse-glow 2s ease-in-out infinite",
              }}
            />
            Popular
          </span>
        </div>
      )}

      {/* Type badge */}
      <div className="mb-4 inline-flex items-center gap-2">
        <program.icon className="h-4 w-4" style={{ color: program.accent }} />
        <span className="text-sm font-semibold" style={{ color: program.accent }}>{program.type}</span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-foreground">{program.name}</h3>

      {/* Description */}
      <p className="mt-3 text-base leading-relaxed text-muted-foreground">
        {program.description}
      </p>

      {/* Meta info */}
      <div className="mt-6 flex flex-wrap gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <Clock className="h-4 w-4" style={{ color: program.accent }} />
          {program.duration}
        </div>
        <div className="flex items-center gap-2">
          <Users className="h-4 w-4" style={{ color: program.accent }} />
          {program.capacity}
        </div>
      </div>

      {/* Outcome */}
      <div className="mt-6 rounded-xl bg-background/50 border border-[#1c1c2c] p-4">
        <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          You will build
        </p>
        <p className="mt-1 text-sm font-semibold text-foreground">
          {program.outcome}
        </p>
      </div>

      {/* Action */}
      <div className="mt-6">
        <Button
          variant="outline"
          className="w-full rounded-full border-[#1c1c2c] bg-transparent text-foreground transition-all hover:scale-[1.01] hover:bg-[#3b9eff]/5"
          style={{
            borderColor: `${program.accent}20`,
          }}
        >
          Learn More
          <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </div>
  )
}


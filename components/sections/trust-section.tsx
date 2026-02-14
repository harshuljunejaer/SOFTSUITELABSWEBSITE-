"use client"

import { useEffect, useState, useRef } from "react"
import { useScrollAnimation } from "@/hooks/use-scroll-animation"
import { cn } from "@/lib/utils"
import { Quote } from "lucide-react"
import { FloatingOrbs } from "@/components/floating-orbs"

const metrics = [
  { value: 500, suffix: "+", label: "Students Taught", color: "#3b9eff" },
  { value: 50, suffix: "+", label: "Partner Schools", color: "#6d5bfa" },
  { value: 95, suffix: "%", label: "Parent Satisfaction", color: "#3dc89b" },
  { value: 200, suffix: "+", label: "Projects Built", color: "#c850a0" },
]

const testimonials = [
  {
    quote:
      "My daughter went from being intimidated by technology to building her own robots. The transformation was incredible.",
    author: "Sarah Chen",
    role: "Parent",
  },
  {
    quote:
      "Finally, a program that teaches real skills through real projects. Our students are more engaged than ever.",
    author: "Dr. Michael Torres",
    role: "STEM Coordinator, Lincoln Middle School",
  },
  {
    quote:
      "I never thought I could build an AI. Now I'm teaching my friends what I learned at Softsuite.",
    author: "Maya Patel",
    role: "Student, Grade 8",
  },
]

export function TrustSection() {
  const [headerRef, headerVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <section id="trust" className="relative bg-secondary py-32 lg:py-40">
      <FloatingOrbs variant="blue" />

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
            Results
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl text-balance">
            Trusted by{" "}
            <span className="bg-gradient-to-r from-[#3b9eff] to-[#3dc89b] bg-clip-text text-transparent">
              families and schools
            </span>
          </h2>
        </div>

        {/* Metrics */}
        <div className="mt-16 grid grid-cols-2 gap-8 lg:grid-cols-4">
          {metrics.map((metric, index) => (
            <MetricCard key={metric.label} metric={metric} index={index} />
          ))}
        </div>

        {/* Testimonials */}
        <div className="mt-20 grid gap-8 md:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.author}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function MetricCard({
  metric,
  index,
}: {
  metric: (typeof metrics)[0]
  index: number
}) {
  const [cardRef, cardVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.3,
  })
  const [count, setCount] = useState(0)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (cardVisible && !hasAnimated.current) {
      hasAnimated.current = true
      const duration = 2000
      const startTime = performance.now()

      const animate = (now: number) => {
        const elapsed = now - startTime
        const progress = Math.min(elapsed / duration, 1)
        // Ease out cubic for smooth deceleration
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.floor(eased * metric.value))

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          setCount(metric.value)
        }
      }

      requestAnimationFrame(animate)
    }
  }, [cardVisible, metric.value])

  return (
    <div
      ref={cardRef}
      className={cn(
        "text-center transition-all duration-700",
        cardVisible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      )}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      <div className="text-4xl font-bold text-foreground md:text-5xl">
        {count}
        <span style={{ color: metric.color }}>{metric.suffix}</span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{metric.label}</p>
      {/* Glow underline */}
      <div
        className="mx-auto mt-3 h-[2px] w-12 rounded-full"
        style={{
          background: metric.color,
          boxShadow: `0 0 8px ${metric.color}60`,
        }}
      />
    </div>
  )
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: (typeof testimonials)[0]
  index: number
}) {
  const [cardRef, cardVisible] = useScrollAnimation<HTMLDivElement>({
    threshold: 0.2,
  })

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative rounded-2xl glass p-8 transition-all duration-700 glow-border",
        cardVisible ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
      )}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      {/* Quote icon */}
      <Quote className="mb-4 h-8 w-8 text-[#3b9eff]/30" />

      {/* Quote text */}
      <blockquote className="text-base leading-relaxed text-foreground/90">
        {`"${testimonial.quote}"`}
      </blockquote>

      {/* Author */}
      <div className="mt-6 border-t border-[#1c1c2c] pt-6">
        <p className="font-bold text-foreground">{testimonial.author}</p>
        <p className="text-sm text-muted-foreground">{testimonial.role}</p>
      </div>
    </div>
  )
}


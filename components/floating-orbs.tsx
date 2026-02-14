"use client"

import { cn } from "@/lib/utils"

interface FloatingOrbsProps {
    className?: string
    variant?: "blue" | "purple" | "mixed"
}

export function FloatingOrbs({ className, variant = "mixed" }: FloatingOrbsProps) {
    const orbs = variant === "mixed" ? [
        { color: "bg-[#3b9eff]", size: "h-[400px] w-[400px]", position: "-top-40 -left-40", delay: "0s", duration: "8s" },
        { color: "bg-[#6d5bfa]", size: "h-[350px] w-[350px]", position: "-bottom-32 -right-32", delay: "2s", duration: "10s" },
        { color: "bg-[#c850a0]", size: "h-[250px] w-[250px]", position: "top-1/3 right-1/4", delay: "4s", duration: "12s" },
    ] : variant === "blue" ? [
        { color: "bg-[#3b9eff]", size: "h-[500px] w-[500px]", position: "-top-48 -right-48", delay: "0s", duration: "9s" },
        { color: "bg-[#3b9eff]", size: "h-[300px] w-[300px]", position: "-bottom-24 -left-24", delay: "3s", duration: "11s" },
    ] : [
        { color: "bg-[#6d5bfa]", size: "h-[450px] w-[450px]", position: "-top-44 -left-44", delay: "0s", duration: "10s" },
        { color: "bg-[#6d5bfa]", size: "h-[300px] w-[300px]", position: "-bottom-28 right-0", delay: "2s", duration: "8s" },
    ]

    return (
        <div className={cn("absolute inset-0 overflow-hidden pointer-events-none", className)}>
            {orbs.map((orb, i) => (
                <div
                    key={i}
                    className={cn(
                        "absolute rounded-full opacity-[0.07] blur-[80px]",
                        orb.color,
                        orb.size,
                        orb.position
                    )}
                    style={{
                        animation: `float ${orb.duration} ease-in-out infinite, morph ${orb.duration} ease-in-out infinite`,
                        animationDelay: orb.delay,
                    }}
                />
            ))}
        </div>
    )
}


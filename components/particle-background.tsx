"use client"

import { useEffect, useRef, useCallback } from "react"

interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    size: number
    opacity: number
    color: string
}

export function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: 0, y: 0 })
    const particlesRef = useRef<Particle[]>([])
    const animationRef = useRef<number>(0)

    const colors = ["#3b9eff", "#6d5bfa", "#3dc89b", "#c850a0"]

    const initParticles = useCallback((width: number, height: number) => {
        const count = Math.floor((width * height) / 12000)
        const particles: Particle[] = []
        for (let i = 0; i < count; i++) {
            particles.push({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.5,
                vy: (Math.random() - 0.5) * 0.5,
                size: Math.random() * 2 + 0.5,
                opacity: Math.random() * 0.5 + 0.2,
                color: colors[Math.floor(Math.random() * colors.length)],
            })
        }
        particlesRef.current = particles
    }, [])

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio
            canvas.height = canvas.offsetHeight * window.devicePixelRatio
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio)
            initParticles(canvas.offsetWidth, canvas.offsetHeight)
        }

        resize()
        window.addEventListener("resize", resize)

        const handleMouseMove = (e: MouseEvent) => {
            const rect = canvas.getBoundingClientRect()
            mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top }
        }
        canvas.addEventListener("mousemove", handleMouseMove)

        const animate = () => {
            const w = canvas.offsetWidth
            const h = canvas.offsetHeight
            ctx.clearRect(0, 0, w, h)

            const particles = particlesRef.current
            const mouse = mouseRef.current

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i]

                // Mouse repulsion
                const dx = p.x - mouse.x
                const dy = p.y - mouse.y
                const dist = Math.sqrt(dx * dx + dy * dy)
                if (dist < 120 && dist > 0) {
                    const force = (120 - dist) / 120
                    p.vx += (dx / dist) * force * 0.2
                    p.vy += (dy / dist) * force * 0.2
                }

                // Apply friction
                p.vx *= 0.98
                p.vy *= 0.98

                // Move
                p.x += p.vx
                p.y += p.vy

                // Boundaries
                if (p.x < 0) p.x = w
                if (p.x > w) p.x = 0
                if (p.y < 0) p.y = h
                if (p.y > h) p.y = 0

                // Draw particle
                ctx.beginPath()
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
                ctx.fillStyle = p.color
                ctx.globalAlpha = p.opacity
                ctx.fill()

                // Draw connections
                for (let j = i + 1; j < particles.length; j++) {
                    const p2 = particles[j]
                    const cdx = p.x - p2.x
                    const cdy = p.y - p2.y
                    const cdist = Math.sqrt(cdx * cdx + cdy * cdy)

                    if (cdist < 100) {
                        ctx.beginPath()
                        ctx.moveTo(p.x, p.y)
                        ctx.lineTo(p2.x, p2.y)
                        ctx.strokeStyle = p.color
                        ctx.globalAlpha = (1 - cdist / 100) * 0.15
                        ctx.lineWidth = 0.5
                        ctx.stroke()
                    }
                }
            }

            ctx.globalAlpha = 1
            animationRef.current = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            cancelAnimationFrame(animationRef.current)
            window.removeEventListener("resize", resize)
            canvas.removeEventListener("mousemove", handleMouseMove)
        }
    }, [initParticles])

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 h-full w-full"
            style={{ pointerEvents: "auto" }}
        />
    )
}


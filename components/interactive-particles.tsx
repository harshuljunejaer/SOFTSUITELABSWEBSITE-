"use client"

import { useEffect, useRef, useCallback } from "react"

interface Particle {
    x: number
    y: number
    vx: number
    vy: number
    size: number
    color: string
    shape: "circle" | "square" | "triangle" | "diamond"
    rotation: number
    rotationSpeed: number
    opacity: number
    baseOpacity: number
}

export function InteractiveParticles() {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const mouseRef = useRef({ x: -1000, y: -1000 })
    const particlesRef = useRef<Particle[]>([])
    const animFrameRef = useRef<number>(0)
    const scrollRef = useRef(0)

    const colors = [
        "#3b9eff",  // blue
        "#6d5bfa",  // purple
        "#c850a0",  // rose
        "#3dc89b",  // teal
        "#5a8fd0",  // steel blue
        "#8a6fcc",  // lavender
        "#4ab0a0",  // seafoam
        "#d68050",  // warm amber
    ]

    const shapes: Particle["shape"][] = ["circle", "square", "triangle", "diamond"]

    const initParticles = useCallback((width: number, height: number) => {
        const totalHeight = Math.max(height, document.documentElement.scrollHeight)
        const count = Math.floor((width * totalHeight) / 18000)
        const particles: Particle[] = []

        for (let i = 0; i < count; i++) {
            const baseOpacity = 0.15 + Math.random() * 0.35
            particles.push({
                x: Math.random() * width,
                y: Math.random() * totalHeight,
                vx: (Math.random() - 0.5) * 0.3,
                vy: (Math.random() - 0.5) * 0.2,
                size: 2 + Math.random() * 5,
                color: colors[Math.floor(Math.random() * colors.length)],
                shape: shapes[Math.floor(Math.random() * shapes.length)],
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.02,
                opacity: baseOpacity,
                baseOpacity,
            })
        }
        return particles
    }, [])

    const drawParticle = useCallback(
        (ctx: CanvasRenderingContext2D, p: Particle, scrollY: number) => {
            const screenY = p.y - scrollY
            if (screenY < -50 || screenY > ctx.canvas.height + 50) return

            ctx.save()
            ctx.translate(p.x, screenY)
            ctx.rotate(p.rotation)
            ctx.globalAlpha = p.opacity
            ctx.fillStyle = p.color

            const s = p.size

            switch (p.shape) {
                case "circle":
                    ctx.beginPath()
                    ctx.arc(0, 0, s, 0, Math.PI * 2)
                    ctx.fill()
                    break
                case "square":
                    ctx.fillRect(-s, -s, s * 2, s * 2)
                    break
                case "triangle":
                    ctx.beginPath()
                    ctx.moveTo(0, -s)
                    ctx.lineTo(s, s)
                    ctx.lineTo(-s, s)
                    ctx.closePath()
                    ctx.fill()
                    break
                case "diamond":
                    ctx.beginPath()
                    ctx.moveTo(0, -s * 1.2)
                    ctx.lineTo(s * 0.8, 0)
                    ctx.lineTo(0, s * 1.2)
                    ctx.lineTo(-s * 0.8, 0)
                    ctx.closePath()
                    ctx.fill()
                    break
            }

            ctx.restore()
        },
        []
    )

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return
        const ctx = canvas.getContext("2d")
        if (!ctx) return

        const resize = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
            if (particlesRef.current.length === 0) {
                particlesRef.current = initParticles(canvas.width, canvas.height)
            }
        }

        resize()
        window.addEventListener("resize", resize)

        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY }
        }

        const handleScroll = () => {
            scrollRef.current = window.scrollY
        }

        // Handle touch for mobile
        const handleTouch = (e: TouchEvent) => {
            if (e.touches.length > 0) {
                mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
            }
        }

        window.addEventListener("mousemove", handleMouseMove)
        window.addEventListener("scroll", handleScroll, { passive: true })
        window.addEventListener("touchmove", handleTouch, { passive: true })

        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)
            const scrollY = scrollRef.current
            const mouse = mouseRef.current
            const totalHeight = document.documentElement.scrollHeight

            particlesRef.current.forEach((p) => {
                // Mouse interaction — push particles away from cursor
                const screenY = p.y - scrollY
                const dx = p.x - mouse.x
                const dy = screenY - mouse.y
                const dist = Math.sqrt(dx * dx + dy * dy)
                const interactRadius = 120

                if (dist < interactRadius && dist > 0) {
                    const force = (1 - dist / interactRadius) * 1.5
                    p.vx += (dx / dist) * force
                    p.vy += (dy / dist) * force
                    p.opacity = Math.min(p.baseOpacity + 0.3, 0.8)
                } else {
                    p.opacity += (p.baseOpacity - p.opacity) * 0.02
                }

                // Apply velocity with gentle drift
                p.x += p.vx
                p.y += p.vy
                p.rotation += p.rotationSpeed

                // Dampen velocity
                p.vx *= 0.97
                p.vy *= 0.97

                // Wrap around edges horizontally
                if (p.x < -20) p.x = canvas.width + 20
                if (p.x > canvas.width + 20) p.x = -20

                // Keep within vertical bounds
                if (p.y < -20) p.y = totalHeight + 20
                if (p.y > totalHeight + 20) p.y = -20

                drawParticle(ctx, p, scrollY)
            })

            animFrameRef.current = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            cancelAnimationFrame(animFrameRef.current)
            window.removeEventListener("resize", resize)
            window.removeEventListener("mousemove", handleMouseMove)
            window.removeEventListener("scroll", handleScroll)
            window.removeEventListener("touchmove", handleTouch)
        }
    }, [initParticles, drawParticle])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 1 }}
            aria-hidden="true"
        />
    )
}

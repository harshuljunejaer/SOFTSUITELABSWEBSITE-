"use client"

import { useEffect, useState } from "react"

export function GlowCursor() {
    const [position, setPosition] = useState({ x: -100, y: -100 })
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setPosition({ x: e.clientX, y: e.clientY })
            if (!isVisible) setIsVisible(true)
        }

        const handleMouseLeave = () => setIsVisible(false)
        const handleMouseEnter = () => setIsVisible(true)

        window.addEventListener("mousemove", handleMouseMove, { passive: true })
        document.addEventListener("mouseleave", handleMouseLeave)
        document.addEventListener("mouseenter", handleMouseEnter)

        return () => {
            window.removeEventListener("mousemove", handleMouseMove)
            document.removeEventListener("mouseleave", handleMouseLeave)
            document.removeEventListener("mouseenter", handleMouseEnter)
        }
    }, [isVisible])

    // Don't render on touch devices
    if (typeof window !== "undefined" && window.matchMedia("(pointer: coarse)").matches) {
        return null
    }

    return (
        <div
            className="pointer-events-none fixed z-[9999] transition-opacity duration-300"
            style={{
                left: position.x - 150,
                top: position.y - 150,
                width: 300,
                height: 300,
                opacity: isVisible ? 1 : 0,
                background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, rgba(123,97,255,0.03) 40%, transparent 70%)",
            }}
        />
    )
}


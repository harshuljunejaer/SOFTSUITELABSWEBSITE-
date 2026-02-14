"use client"

import { useScrollProgress } from "@/hooks/use-scroll-animation"

export function ScrollProgress() {
    const progress = useScrollProgress()

    return (
        <div className="fixed top-0 left-0 right-0 z-[100] h-[2px]">
            <div
                className="h-full transition-all duration-75 ease-out"
                style={{
                    width: `${progress * 100}%`,
                    background: "linear-gradient(90deg, #3b9eff, #6d5bfa, #c850a0)",
                    boxShadow: "0 0 10px rgba(0,212,255,0.5), 0 0 20px rgba(123,97,255,0.3)",
                }}
            />
        </div>
    )
}


"use client"

import { useEffect, useState } from "react"

interface TypingAnimationProps {
    words: string[]
    className?: string
    typingSpeed?: number
    deletingSpeed?: number
    pauseTime?: number
}

export function TypingAnimation({
    words,
    className = "",
    typingSpeed = 100,
    deletingSpeed = 60,
    pauseTime = 2000,
}: TypingAnimationProps) {
    const [currentWordIndex, setCurrentWordIndex] = useState(0)
    const [currentText, setCurrentText] = useState("")
    const [isDeleting, setIsDeleting] = useState(false)

    useEffect(() => {
        const word = words[currentWordIndex]

        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    setCurrentText(word.substring(0, currentText.length + 1))
                    if (currentText.length + 1 === word.length) {
                        setTimeout(() => setIsDeleting(true), pauseTime)
                    }
                } else {
                    setCurrentText(word.substring(0, currentText.length - 1))
                    if (currentText.length === 0) {
                        setIsDeleting(false)
                        setCurrentWordIndex((prev) => (prev + 1) % words.length)
                    }
                }
            },
            isDeleting ? deletingSpeed : typingSpeed
        )

        return () => clearTimeout(timeout)
    }, [currentText, isDeleting, currentWordIndex, words, typingSpeed, deletingSpeed, pauseTime])

    return (
        <span className={className}>
            {currentText}
            <span
                className="inline-block w-[3px] h-[0.9em] ml-1 align-middle"
                style={{
                    background: "linear-gradient(to bottom, #3b9eff, #6d5bfa)",
                    animation: "typing-cursor 0.8s steps(1) infinite",
                }}
            />
        </span>
    )
}


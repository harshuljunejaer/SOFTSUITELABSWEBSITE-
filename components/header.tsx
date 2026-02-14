"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

const navLinks = [
  { href: "#programs", label: "Programs" },
  { href: "#kits", label: "Kits" },
  { href: "#journey", label: "Journey" },
  { href: "#trust", label: "About" },
]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-out",
        isScrolled
          ? "shadow-lg shadow-black/20"
          : "bg-transparent"
      )}
      style={
        isScrolled
          ? {
            background: "rgba(8, 8, 14, 0.95)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            borderBottom: "1px solid rgba(255,255,255,0.04)",
          }
          : undefined
      }
    >
      {/* Subtle bottom glow line on scroll */}
      {isScrolled && (
        <div
          className="absolute bottom-0 left-0 right-0 h-[1px]"
          style={{
            background: "linear-gradient(90deg, transparent, rgba(0,212,255,0.12), rgba(123,97,255,0.12), transparent)",
          }}
        />
      )}

      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="text-xl font-bold tracking-tight text-foreground transition-all hover:opacity-80"
        >
          <span className="bg-gradient-to-r from-[#3b9eff] to-[#8b6fff] bg-clip-text text-transparent">Softsuite</span>{" "}
          <span className="text-foreground">Labs</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted-foreground transition-all hover:text-foreground relative group"
            >
              {link.label}
              <span
                className="absolute -bottom-1 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full"
                style={{ background: "linear-gradient(90deg, #3b9eff, #8b6fff)" }}
              />
            </Link>
          ))}
          <Button
            size="sm"
            className="rounded-full px-5 font-semibold transition-all hover:scale-[1.04]"
            style={{
              background: "linear-gradient(135deg, #3b9eff, #6d5bfa)",
              color: "#fff",
              boxShadow: "0 2px 16px rgba(59,158,255,0.2)",
            }}
          >
            Get Started
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={cn(
          "md:hidden overflow-hidden transition-all duration-300 ease-out",
          isMobileMenuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        <div
          className="border-t border-[#1c1c2c] px-6 py-4 space-y-4"
          style={{
            background: "rgba(8, 8, 14, 0.97)",
            backdropFilter: "blur(24px)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Button
            size="sm"
            className="w-full rounded-full font-semibold"
            style={{
              background: "linear-gradient(135deg, #3b9eff, #6d5bfa)",
              color: "#fff",
            }}
          >
            Get Started
          </Button>
        </div>
      </div>
    </header>
  )
}


import Link from "next/link"
import { Mail, MapPin, Phone } from "lucide-react"

const footerLinks = {
  programs: [
    { label: "Workshops", href: "#programs" },
    { label: "Bootcamps", href: "#programs" },
    { label: "Summer Programs", href: "#programs" },
  ],
  resources: [
    { label: "Learning Kits", href: "#kits" },
    { label: "Student Projects", href: "#trust" },
    { label: "Parent Guide", href: "#" },
  ],
  company: [
    { label: "About Us", href: "#about" },
    { label: "Careers", href: "#" },
    { label: "Contact", href: "#contact" },
  ],
}

const socialLinks = [
  { label: "Twitter", href: "#", icon: "X" },
  { label: "LinkedIn", href: "#", icon: "in" },
  { label: "Instagram", href: "#", icon: "IG" },
]

export function Footer() {
  return (
    <footer className="relative bg-[#060609]">
      {/* Gradient top border */}
      <div
        className="absolute top-0 left-0 right-0 h-[1px]"
        style={{
          background: "linear-gradient(90deg, transparent, #3b9eff40, #6d5bfa40, #c850a040, transparent)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="text-2xl font-bold tracking-tight"
            >
              <span className="bg-gradient-to-r from-[#3b9eff] to-[#6d5bfa] bg-clip-text text-transparent">Softsuite</span>{" "}
              <span className="text-foreground">Labs</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Empowering the next generation of innovators through hands-on AI,
              Robotics, and IoT education.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href="mailto:hello@softsuite.com"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-[#3b9eff]"
              >
                <Mail className="h-4 w-4" />
                hello@softsuite.com
              </a>
              <a
                href="tel:+1234567890"
                className="flex items-center gap-3 text-sm text-muted-foreground transition-colors hover:text-[#3b9eff]"
              >
                <Phone className="h-4 w-4" />
                (123) 456-7890
              </a>
              <p className="flex items-center gap-3 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                San Francisco, CA
              </p>
            </div>
          </div>

          {/* Links Columns */}
          <div>
            <h4 className="text-sm font-bold text-foreground">Programs</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.programs.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#3b9eff]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground">Resources</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#3b9eff]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold text-foreground">Company</h4>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#3b9eff]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-[#1c1c2c] pt-8 md:flex-row">
          <p className="text-sm text-muted-foreground/50">
            {new Date().getFullYear()} Softsuite Labs. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#1c1c2c] text-xs font-medium text-muted-foreground transition-all hover:scale-110 hover:border-[#3b9eff]/40 hover:text-[#3b9eff] hover:shadow-[0_0_10px_rgba(0,212,255,0.15)]"
                aria-label={social.label}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}


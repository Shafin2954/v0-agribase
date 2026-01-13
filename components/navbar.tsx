"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { LINKS } from "@/lib/constants"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background shadow-lg border-b border-border/50" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-full overflow-hidden transition-transform group-hover:scale-110">
              <Image
                src="/logo.png"
                alt="AgriBase Logo"
                width={36}
                height={36}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-xl lg:text-2xl font-bold text-foreground">AgriBase</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="#features"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Features
            </Link>
            <Link
              href="#map"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Live Map
            </Link>
            <Link
              href="#technology"
              className="text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
            >
              Technology
            </Link>
          </div>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="outline" size="sm" className="font-medium bg-transparent" asChild>
              <a href={LINKS.APK_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                Download APK
              </a>
            </Button>
            <Button size="sm" className="font-medium bg-primary hover:bg-primary/90" asChild>
              <a href={LINKS.WEB_DEMO} target="_blank" rel="noopener noreferrer">
                Try Web Demo
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 space-y-4 border-t border-border">
            <Link
              href="#features"
              className="block text-sm font-medium text-foreground/80 hover:text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Features
            </Link>
            <Link
              href="#map"
              className="block text-sm font-medium text-foreground/80 hover:text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Live Map
            </Link>
            <Link
              href="#technology"
              className="block text-sm font-medium text-foreground/80 hover:text-foreground"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Technology
            </Link>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" size="sm" className="w-full bg-transparent" asChild>
                <a href={LINKS.APK_DOWNLOAD} target="_blank" rel="noopener noreferrer">
                  Download APK
                </a>
              </Button>
              <Button size="sm" className="w-full bg-primary hover:bg-primary/90" asChild>
                <a href={LINKS.WEB_DEMO} target="_blank" rel="noopener noreferrer">
                  Try Web Demo
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

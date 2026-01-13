import { Github, FileText } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-muted/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="w-10 h-10 rounded-full overflow-hidden transition-transform group-hover:scale-110">
                <Image
                  src="/logo.png"
                  alt="AgriBase Logo"
                  width={40}
                  height={40}
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="text-2xl font-bold text-foreground">AgriBase</span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Empowering Bangladesh's agriculture with AI-powered insights and predictions.
            </p>
          </div>

          {/* Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Resources</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="https://github.com/jawatalsovon/MXB2026-Dhaka-AgriBase-AgriBase"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2"
                >
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Stats */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Quick Stats</h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>155+ Crops Supported</li>
              <li>64 Districts Covered</li>
              <li>95% ML Accuracy</li>
              <li>Real-time Data Updates</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} AgriBase. Built for national AI Build-a-thon 2026.
            </p>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <span>Made with 💚 in Bangladesh</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

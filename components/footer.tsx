import { Github, Mail, Linkedin } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t border-[#EAE2D7] bg-[#F5F0E8]/60">
      <div className="max-w-[1100px] mx-auto px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
            <span className="text-sm font-bold text-[#262322] tracking-tight">
              minari0v0
            </span>
            <span className="hidden sm:inline text-[#D5C9B9]">·</span>
            <p className="text-xs text-[#8C8076]">
              © {new Date().getFullYear()} minari0v0. All rights reserved.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="https://github.com/minari0v0"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-[#73685F] hover:text-[#9E5A22] hover:bg-[#EAE2D7]/60 transition-all"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href="https://www.linkedin.com/in/minari0v0/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full text-[#73685F] hover:text-[#9E5A22] hover:bg-[#EAE2D7]/60 transition-all"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="mailto:cc360653@gmail.com"
              className="p-2 rounded-full text-[#73685F] hover:text-[#9E5A22] hover:bg-[#EAE2D7]/60 transition-all"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

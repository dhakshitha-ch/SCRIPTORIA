"use client"

import Image from "next/image"
import ScriptoriaLogo from "@/components/scriptoria-logo"

function FilmStripDecoration({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 120 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="0" y="0" width="120" height="400" rx="4" fill="url(#filmGrad)" fillOpacity="0.15" />
      {Array.from({ length: 20 }).map((_, i) => (
        <g key={i}>
          <rect x="4" y={i * 20 + 2} width="10" height="14" rx="1" fill="url(#filmGrad)" fillOpacity="0.3" />
          <rect x="106" y={i * 20 + 2} width="10" height="14" rx="1" fill="url(#filmGrad)" fillOpacity="0.3" />
        </g>
      ))}
      <defs>
        <linearGradient id="filmGrad" x1="0" y1="0" x2="120" y2="400" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6ee2f5" />
          <stop offset="1" stopColor="#6454f0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ClapperboardDecoration({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 80 70" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="5" y="20" width="70" height="45" rx="3" stroke="url(#clapGrad)" strokeWidth="2" fillOpacity="0" />
      <path d="M5 20 L75 20 L70 5 L0 5 Z" stroke="url(#clapGrad)" strokeWidth="2" fillOpacity="0" />
      <line x1="15" y1="5" x2="20" y2="20" stroke="url(#clapGrad)" strokeWidth="1.5" strokeOpacity="0.6" />
      <line x1="30" y1="5" x2="35" y2="20" stroke="url(#clapGrad)" strokeWidth="1.5" strokeOpacity="0.6" />
      <line x1="45" y1="5" x2="50" y2="20" stroke="url(#clapGrad)" strokeWidth="1.5" strokeOpacity="0.6" />
      <line x1="60" y1="5" x2="65" y2="20" stroke="url(#clapGrad)" strokeWidth="1.5" strokeOpacity="0.6" />
      <defs>
        <linearGradient id="clapGrad" x1="0" y1="0" x2="80" y2="70" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6ee2f5" />
          <stop offset="1" stopColor="#6454f0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ReelDecoration({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="50" cy="50" r="45" stroke="url(#reelGrad)" strokeWidth="2" fillOpacity="0" />
      <circle cx="50" cy="50" r="12" stroke="url(#reelGrad)" strokeWidth="2" fillOpacity="0" />
      <circle cx="50" cy="50" r="3" fill="url(#reelGrad)" />
      <circle cx="50" cy="22" r="6" stroke="url(#reelGrad)" strokeWidth="1.5" fillOpacity="0" />
      <circle cx="50" cy="78" r="6" stroke="url(#reelGrad)" strokeWidth="1.5" fillOpacity="0" />
      <circle cx="22" cy="50" r="6" stroke="url(#reelGrad)" strokeWidth="1.5" fillOpacity="0" />
      <circle cx="78" cy="50" r="6" stroke="url(#reelGrad)" strokeWidth="1.5" fillOpacity="0" />
      <defs>
        <linearGradient id="reelGrad" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
          <stop stopColor="#6ee2f5" />
          <stop offset="1" stopColor="#6454f0" />
        </linearGradient>
      </defs>
    </svg>
  )
}

export default function LandingHero({ onNext }: { onNext: () => void }) {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-background">
      {/* Background glow effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-[120px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, rgba(110,226,245,0.15), transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-[120px] animate-pulse-glow"
          style={{ background: "radial-gradient(circle, rgba(100,84,240,0.15), transparent 70%)", animationDelay: "1.5s" }}
        />
      </div>

      {/* Film strip decorations */}
      <FilmStripDecoration className="absolute -left-4 top-0 w-16 h-full opacity-40 hidden lg:block" />
      <FilmStripDecoration className="absolute -right-4 top-0 w-16 h-full opacity-40 hidden lg:block" />

      {/* Floating film elements */}
      <ClapperboardDecoration className="absolute top-20 left-[10%] w-16 h-16 opacity-30 animate-float hidden md:block" />
      <ReelDecoration className="absolute top-32 right-[12%] w-20 h-20 opacity-25 animate-float hidden md:block" style={{ animationDelay: "2s" }} />
      <ClapperboardDecoration className="absolute bottom-32 left-[15%] w-12 h-12 opacity-20 animate-float hidden md:block" style={{ animationDelay: "4s" }} />
      <ReelDecoration className="absolute bottom-20 right-[10%] w-16 h-16 opacity-20 animate-float hidden md:block" style={{ animationDelay: "1s" }} />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-8 px-4 animate-slide-up">
        {/* Logo */}
        <div className="relative w-48 h-32 md:w-64 md:h-40 animate-float">
          <ScriptoriaLogo className="w-full h-full drop-shadow-[0_0_30px_rgba(110,226,245,0.4)]" />
        </div>

        {/* Title */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight gradient-text text-center">
          Scriptoria
        </h1>

        {/* Tagline */}
        <p className="text-lg md:text-xl text-muted-foreground text-center max-w-xl leading-relaxed">
          From idea to action. AI-powered film pre-production
          <br />
          <span className="text-foreground/70">that turns your story into a shooting plan.</span>
        </p>

        {/* Decorative line */}
        <div className="w-24 h-px bg-gradient-to-r from-[#6ee2f5] to-[#6454f0] opacity-60" />

        {/* Next button */}
        <button
          onClick={onNext}
          className="group relative mt-4 px-10 py-4 rounded-full font-semibold text-lg text-background transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:ring-offset-2 focus:ring-offset-background"
          style={{ background: "linear-gradient(135deg, #6ee2f5, #6454f0)" }}
        >
          <span className="relative z-10 flex items-center gap-2">
            Get Started
            <svg
              className="w-5 h-5 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </button>
      </div>

      {/* Bottom film strip decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-8 opacity-20" style={{ background: "repeating-linear-gradient(90deg, transparent, transparent 40px, #6ee2f5 40px, #6ee2f5 42px, transparent 42px, transparent 80px)" }} />
    </section>
  )
}

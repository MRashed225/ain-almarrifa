"use client"

import { useEffect, useState } from "react"

export function ProfessionalBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900" />

      {/* Geometric grid overlay */}
      <div className="absolute inset-0 opacity-20">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            </pattern>
            <pattern id="dots" width="20" height="20" patternUnits="userSpaceOnUse">
              <circle cx="10" cy="10" r="1" fill="rgba(255,255,255,0.1)" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      {/* Floating geometric shapes */}
      <div className="absolute inset-0">
        {/* Large hexagon */}
        <div className="absolute top-20 right-20 animate-spin-slow">
          <svg width="200" height="200" viewBox="0 0 200 200" className="text-blue-400/10">
            <polygon
              points="100,20 170,60 170,140 100,180 30,140 30,60"
              fill="currentColor"
              stroke="rgba(59, 130, 246, 0.2)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Medium triangle */}
        <div className="absolute bottom-32 left-16 animate-pulse">
          <svg width="150" height="150" viewBox="0 0 150 150" className="text-purple-400/10">
            <polygon
              points="75,25 125,100 25,100"
              fill="currentColor"
              stroke="rgba(147, 51, 234, 0.2)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Small diamond */}
        <div className="absolute top-1/3 left-1/4 animate-bounce-slow">
          <svg width="80" height="80" viewBox="0 0 80 80" className="text-cyan-400/15">
            <polygon
              points="40,10 70,40 40,70 10,40"
              fill="currentColor"
              stroke="rgba(6, 182, 212, 0.3)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Circles with different sizes */}
        <div className="absolute bottom-1/4 right-1/3 animate-pulse-slow">
          <div className="w-32 h-32 rounded-full border-2 border-indigo-400/20 bg-indigo-400/5" />
        </div>

        <div className="absolute top-1/2 right-1/4 animate-float">
          <div className="w-24 h-24 rounded-full border-2 border-blue-400/25 bg-blue-400/10" />
        </div>
      </div>

      {/* Animated lines */}
      <div className="absolute inset-0">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="lineGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0)" />
              <stop offset="50%" stopColor="rgba(59, 130, 246, 0.3)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
            </linearGradient>
            <linearGradient id="lineGradient2" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(147, 51, 234, 0)" />
              <stop offset="50%" stopColor="rgba(147, 51, 234, 0.3)" />
              <stop offset="100%" stopColor="rgba(147, 51, 234, 0)" />
            </linearGradient>
          </defs>

          <line
            x1="0"
            y1="30%"
            x2="100%"
            y2="30%"
            stroke="url(#lineGradient1)"
            strokeWidth="1"
            className="animate-slide-right"
          />
          <line
            x1="0"
            y1="70%"
            x2="100%"
            y2="70%"
            stroke="url(#lineGradient2)"
            strokeWidth="1"
            className="animate-slide-left"
          />
        </svg>
      </div>

      {/* Particle system */}
      <div className="absolute inset-0">
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-white/20 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 6}s`,
            }}
          />
        ))}
      </div>

      {/* Glowing orbs */}
      <div className="absolute top-1/4 left-1/3 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
      <div className="absolute bottom-1/3 right-1/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl animate-pulse-delayed" />
      <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-cyan-500/15 rounded-full blur-2xl animate-float" />

      {/* Overlay gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 via-transparent to-slate-900/30" />
    </div>
  )
}

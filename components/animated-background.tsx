"use client"

import { useEffect, useState } from "react"

export function AnimatedBackground() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 animate-pulse" />

      {/* Floating geometric shapes */}
      <div className="absolute inset-0">
        {/* Large circle */}
        <div
          className="absolute top-20 right-20 w-64 h-64 bg-gradient-to-r from-blue-200/30 to-indigo-200/30 rounded-full animate-bounce"
          style={{ animationDuration: "6s" }}
        />

        {/* Medium circle */}
        <div
          className="absolute bottom-32 left-16 w-48 h-48 bg-gradient-to-r from-purple-200/20 to-pink-200/20 rounded-full animate-pulse"
          style={{ animationDuration: "4s" }}
        />

        {/* Small circles */}
        <div
          className="absolute top-1/3 left-1/4 w-32 h-32 bg-gradient-to-r from-cyan-200/25 to-blue-200/25 rounded-full animate-ping"
          style={{ animationDuration: "3s" }}
        />

        <div
          className="absolute bottom-1/4 right-1/3 w-24 h-24 bg-gradient-to-r from-indigo-200/30 to-purple-200/30 rounded-full animate-bounce"
          style={{ animationDuration: "5s" }}
        />

        {/* Floating books */}
        <div className="absolute top-1/4 right-1/4 animate-float">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="text-blue-300/40">
            <path
              d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="absolute bottom-1/3 left-1/3 animate-float-delayed">
          <svg width="35" height="35" viewBox="0 0 24 24" fill="none" className="text-purple-300/40">
            <path
              d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="12" cy="13" r="3" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>

        {/* Floating stars */}
        <div className="absolute top-16 left-1/2 animate-twinkle">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-yellow-300/50">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>

        <div className="absolute bottom-20 right-16 animate-twinkle-delayed">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="text-blue-300/50">
            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
          </svg>
        </div>

        {/* Animated lines */}
        <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-200/30 to-transparent animate-slide-right" />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-200/30 to-transparent animate-slide-left" />
      </div>

      {/* Particle effect */}
      <div className="absolute inset-0">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-blue-300/30 rounded-full animate-float-particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}

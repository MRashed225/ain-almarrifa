"use client"

export function GeometricShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Complex geometric pattern */}
      <div className="absolute top-0 left-0 w-full h-full">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            {/* Complex gradient definitions */}
            <radialGradient id="complexGradient1" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.1)" />
              <stop offset="100%" stopColor="rgba(59, 130, 246, 0)" />
            </radialGradient>
            <radialGradient id="complexGradient2" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(147, 51, 234, 0.1)" />
              <stop offset="100%" stopColor="rgba(147, 51, 234, 0)" />
            </radialGradient>

            {/* Pattern definitions */}
            <pattern id="hexPattern" x="0" y="0" width="100" height="87" patternUnits="userSpaceOnUse">
              <polygon
                points="50,5 85,25 85,65 50,85 15,65 15,25"
                fill="none"
                stroke="rgba(255,255,255,0.05)"
                strokeWidth="1"
              />
            </pattern>
          </defs>

          {/* Background patterns */}
          <rect width="100%" height="100%" fill="url(#hexPattern)" />

          {/* Animated geometric elements */}
          <g className="animate-spin-very-slow origin-center">
            <circle cx="20%" cy="30%" r="100" fill="url(#complexGradient1)" />
            <polygon points="20%,20% 30%,20% 25%,30%" fill="rgba(59, 130, 246, 0.1)" className="animate-pulse" />
          </g>

          <g className="animate-spin-reverse origin-center">
            <circle cx="80%" cy="70%" r="80" fill="url(#complexGradient2)" />
            <polygon
              points="75%,65% 85%,65% 80%,75%"
              fill="rgba(147, 51, 234, 0.1)"
              className="animate-pulse-delayed"
            />
          </g>
        </svg>
      </div>

      {/* 3D-like geometric shapes */}
      <div className="absolute top-1/4 right-1/4 transform rotate-12 animate-float">
        <div className="relative">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400/20 to-blue-600/20 transform rotate-45 shadow-2xl" />
          <div className="absolute top-2 left-2 w-20 h-20 bg-gradient-to-br from-blue-300/10 to-blue-500/10 transform rotate-45" />
        </div>
      </div>

      <div className="absolute bottom-1/3 left-1/5 transform -rotate-12 animate-float-delayed">
        <div className="relative">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-400/20 to-purple-600/20 rounded-full shadow-2xl" />
          <div className="absolute top-1 left-1 w-16 h-16 bg-gradient-to-br from-purple-300/10 to-purple-500/10 rounded-full" />
        </div>
      </div>
    </div>
  )
}

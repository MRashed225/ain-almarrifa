"use client"

import { useState } from "react"
import Image from "next/image"
import { AlertCircle } from "lucide-react"

interface ImageWithFallbackProps {
  src: string
  alt: string
  fill?: boolean
  className?: string
  sizes?: string
  priority?: boolean
  onLoadSuccess?: () => void
  onLoadError?: (error: string) => void
}

export function ImageWithFallback({
  src,
  alt,
  fill = false,
  className = "",
  sizes,
  priority = false,
  onLoadSuccess,
  onLoadError,
}: ImageWithFallbackProps) {
  const [imageError, setImageError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  const handleImageLoad = () => {
    setIsLoading(false)
    setImageError(null)
    onLoadSuccess?.()
    console.log(`✅ Successfully loaded image: ${src}`)
  }

  const handleImageError = () => {
    setIsLoading(false)
    const errorMsg = `Failed to load image: ${src}`
    setImageError(errorMsg)
    onLoadError?.(errorMsg)
    console.error(`❌ ${errorMsg}`)
  }

  if (imageError) {
    return (
      <div className={`flex items-center justify-center bg-gray-100 ${className}`}>
        <div className="text-center p-4">
          <AlertCircle className="h-8 w-8 text-gray-400 mx-auto mb-2" />
          <div className="text-sm text-gray-500 mb-1">فشل في تحميل الصورة</div>
          <div className="text-xs text-gray-400 break-all">{src}</div>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative ${className}`}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-gray-100">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      )}

      <Image
        src={src || "/placeholder.svg"}
        alt={alt}
        fill={fill}
        className={`transition-opacity duration-300 ${isLoading ? "opacity-0" : "opacity-100"}`}
        sizes={sizes}
        priority={priority}
        onLoad={handleImageLoad}
        onError={handleImageError}
        style={{ objectFit: "cover" }}
      />
    </div>
  )
}

"use client"

import { useState, useEffect, useCallback } from "react"
import { getImagesFromFolder } from "@/lib/supabase"

export function useServiceImages(folderName: string) {
  const [images, setImages] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchImages = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      console.log(`🔄 Fetching images for folder: ${folderName}`)

      // Always attempt to fetch images directly - don't rely on root listing
      const imageUrls = await getImagesFromFolder(folderName)
      console.log(`📊 Retrieved ${imageUrls.length} images for ${folderName}`)

      setImages(imageUrls)

      if (imageUrls.length === 0) {
        setError(`لا توجد صور في المجلد: ${folderName}`)
      }
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "فشل في تحميل الصور"
      setError(errorMessage)
      console.error(`❌ Error fetching images for ${folderName}:`, err)
    } finally {
      setLoading(false)
    }
  }, [folderName])

  useEffect(() => {
    if (folderName) {
      fetchImages()
    }
  }, [folderName, fetchImages])

  const refetch = useCallback(() => {
    fetchImages()
  }, [fetchImages])

  return { images, loading, error, refetch }
}

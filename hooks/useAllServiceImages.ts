"use client"

import { useState, useEffect } from "react"
import { getAllServiceImages } from "@/lib/supabase"

export function useAllServiceImages() {
  const [serviceImages, setServiceImages] = useState<Record<string, string[]>>({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchAllImages() {
      try {
        setLoading(true)
        setError(null)
        const images = await getAllServiceImages()
        setServiceImages(images)
      } catch (err) {
        setError("فشل في تحميل الصور")
        console.error("Error fetching all images:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchAllImages()
  }, [])

  return { serviceImages, loading, error }
}

import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://eiuymdrmziootbxqkevu.supabase.co"
const supabaseAnonKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVpdXltZHJtemlvb3RieHFrZXZ1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTMwMjA2NjAsImV4cCI6MjA2ODU5NjY2MH0.t39v3wLOP3Rh2RHQGcrH1UjRvwcCA7Jxf14TE5oRJ7I"

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Construct public URL manually to ensure correct format
export function getPublicImageUrl(bucketName: string, filePath: string): string {
  // Remove any leading slashes and normalize the path
  const normalizedPath = filePath.replace(/^\/+/, "")

  // Construct the URL using the exact format from your example
  const publicUrl = `${supabaseUrl}/storage/v1/object/public/${bucketName}/${normalizedPath}`

  console.log(`🔗 Constructed URL: ${publicUrl}`)
  return publicUrl
}

// Test if an image URL is accessible
export async function testImageUrl(url: string): Promise<boolean> {
  try {
    const response = await fetch(url, { method: "HEAD" })
    const isAccessible = response.ok
    console.log(
      `🖼️ Image test for ${url}: ${isAccessible ? "✅ Accessible" : "❌ Not accessible"} (Status: ${response.status})`,
    )
    return isAccessible
  } catch (error) {
    console.error(`🚫 Error testing image URL ${url}:`, error)
    return false
  }
}

// Get images from a specific folder with proper URL construction
export async function getImagesFromFolder(folderName: string): Promise<string[]> {
  try {
    console.log(`🔍 Fetching images from folder: ${folderName}`)

    const { data, error } = await supabase.storage.from("ainalmaarifa").list(folderName, {
      limit: 100,
      offset: 0,
    })

    if (error) {
      console.error(`❌ Error listing files in ${folderName}:`, error)

      // If we get a "not found" error, try some common variations
      if (error.message?.includes("not found") || error.message?.includes("does not exist")) {
        console.log(`🔄 Trying alternative folder names for: ${folderName}`)

        // Try without hyphens
        const alternativeName = folderName.replace(/-/g, "")
        if (alternativeName !== folderName) {
          console.log(`🔄 Trying alternative: ${alternativeName}`)
          return await getImagesFromFolder(alternativeName)
        }

        // Try with underscores
        const underscoreName = folderName.replace(/-/g, "_")
        if (underscoreName !== folderName) {
          console.log(`🔄 Trying alternative: ${underscoreName}`)
          return await getImagesFromFolder(underscoreName)
        }
      }

      return []
    }

    if (!data || data.length === 0) {
      console.warn(`📭 No files found in folder: ${folderName}`)
      return []
    }

    console.log(
      `📂 Found ${data.length} files in ${folderName}:`,
      data.map((f) => f.name),
    )

    // Filter image files
    const imageFiles = data.filter((file) => {
      const isImage = /\.(jpg|jpeg|png|gif|webp|svg)$/i.test(file.name)
      const isNotPlaceholder = file.name !== ".emptyFolderPlaceholder"
      return isImage && isNotPlaceholder
    })

    console.log(
      `🖼️ Found ${imageFiles.length} image files:`,
      imageFiles.map((f) => f.name),
    )

    if (imageFiles.length === 0) {
      console.warn(`🚫 No image files found in ${folderName}`)
      return []
    }

    // Construct public URLs manually
    const imageUrls = imageFiles.map((file) => {
      const filePath = `${folderName}/${file.name}`
      return getPublicImageUrl("ainalmaarifa", filePath)
    })

    // Test the first URL to verify accessibility
    if (imageUrls.length > 0) {
      console.log(`🧪 Testing first image URL...`)
      const firstUrlAccessible = await testImageUrl(imageUrls[0])
      if (!firstUrlAccessible) {
        console.warn(`⚠️ First image URL not accessible: ${imageUrls[0]}`)
      }
    }

    console.log(`✅ Returning ${imageUrls.length} image URLs for ${folderName}`)
    return imageUrls
  } catch (error) {
    console.error(`💥 Error in getImagesFromFolder for ${folderName}:`, error)
    return []
  }
}

// Try to discover actual folder names by testing common variations
export async function discoverFolderNames(): Promise<string[]> {
  const possibleFolders = [
    // Original names
    "greeting-cards",
    "wedding-invitations",
    "cv-resume",
    "baby-cards",
    "certificates",
    "commercial-ads",
    "hospitality-cards",

    // Without hyphens
    "greetingcards",
    "weddinginvitations",
    "cvresume",
    "babycards",
    "certificates",
    "commercialads",
    "hospitalitycards",

    // With underscores
    "greeting_cards",
    "wedding_invitations",
    "cv_resume",
    "baby_cards",
    "certificates",
    "commercial_ads",
    "hospitality_cards",

    // Alternative names
    "cards",
    "invitations",
    "resume",
    "cv",
    "baby",
    "ads",
    "commercial",
  ]

  const existingFolders: string[] = []

  for (const folder of possibleFolders) {
    try {
      const { data, error } = await supabase.storage.from("ainalmaarifa").list(folder, { limit: 1 })

      if (!error && data !== null) {
        console.log(`✅ Found folder: ${folder}`)
        existingFolders.push(folder)
      }
    } catch (err) {
      // Ignore errors, just means folder doesn't exist
    }
  }

  console.log(`🗂️ Discovered folders:`, existingFolders)
  return existingFolders
}

// Verify bucket permissions and accessibility with folder discovery
export async function verifyBucketAccess(): Promise<{
  canList: boolean
  canAccess: boolean
  folders: string[]
  sampleUrls: string[]
  discoveredFolders: string[]
}> {
  try {
    console.log("🔐 Verifying bucket access...")

    // Test listing root directory
    const { data: rootData, error: rootError } = await supabase.storage.from("ainalmaarifa").list("", { limit: 10 })

    const canList = !rootError && rootData !== null
    console.log(`📋 Can list bucket contents: ${canList ? "✅" : "❌"}`)

    if (rootError) {
      console.error("❌ Root listing error:", rootError)
    }

    const folders = rootData?.map((item) => item.name) || []
    console.log("📁 Root listing folders:", folders)

    // Try to discover actual folders by testing direct access
    const discoveredFolders = await discoverFolderNames()

    // Test sample URLs from discovered folders
    const sampleUrls: string[] = []
    let canAccess = false

    const foldersToTest = discoveredFolders.length > 0 ? discoveredFolders : folders

    if (foldersToTest.length > 0) {
      for (const folder of foldersToTest.slice(0, 3)) {
        // Test first 3 folders
        try {
          const { data: folderData, error: folderError } = await supabase.storage
            .from("ainalmaarifa")
            .list(folder, { limit: 3 })

          if (!folderError && folderData && folderData.length > 0) {
            const imageFiles = folderData.filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file.name))

            if (imageFiles.length > 0) {
              const sampleUrl = getPublicImageUrl("ainalmaarifa", `${folder}/${imageFiles[0].name}`)
              sampleUrls.push(sampleUrl)

              if (!canAccess) {
                canAccess = await testImageUrl(sampleUrl)
              }
            }
          }
        } catch (err) {
          console.warn(`⚠️ Error testing folder ${folder}:`, err)
        }
      }
    }

    return {
      canList,
      canAccess,
      folders,
      sampleUrls,
      discoveredFolders,
    }
  } catch (error) {
    console.error("💥 Error verifying bucket access:", error)
    return {
      canList: false,
      canAccess: false,
      folders: [],
      sampleUrls: [],
      discoveredFolders: [],
    }
  }
}

// Get all service images with better folder discovery
export async function getAllServiceImages(): Promise<Record<string, string[]>> {
  console.log("🚀 Starting to fetch all service images...")

  // First verify bucket access and discover folders
  const accessInfo = await verifyBucketAccess()
  console.log("🔐 Bucket access verification:", accessInfo)

  const serviceFolders = [
    "greeting-cards",
    "wedding-invitations",
    "cv-resume",
    "baby-cards",
    "certificates",
    "commercial-ads",
    "hospitality-cards",
  ]

  const serviceImages: Record<string, string[]> = {}

  for (const folder of serviceFolders) {
    console.log(`\n🔄 Processing folder: ${folder}`)

    // Always try to fetch images, regardless of root listing
    const images = await getImagesFromFolder(folder)
    serviceImages[folder] = images
    console.log(`📊 Result for ${folder}: ${images.length} images`)
  }

  return serviceImages
}

// Test specific folder with detailed logging and alternatives
export async function debugFolder(folderName: string): Promise<void> {
  console.log(`\n🔍 DEBUG: Testing folder '${folderName}'`)

  try {
    // Test folder listing
    const { data, error } = await supabase.storage.from("ainalmaarifa").list(folderName, { limit: 100 })

    console.log(`📂 Folder listing result:`, {
      success: !error,
      fileCount: data?.length || 0,
      error: error?.message,
    })

    if (error) {
      console.log(`🔄 Testing alternative folder names...`)

      // Try alternatives
      const alternatives = [
        folderName.replace(/-/g, ""),
        folderName.replace(/-/g, "_"),
        folderName.split("-")[0], // Just first part
      ]

      for (const alt of alternatives) {
        if (alt !== folderName) {
          console.log(`🧪 Testing: ${alt}`)
          const { data: altData, error: altError } = await supabase.storage.from("ainalmaarifa").list(alt, { limit: 5 })

          if (!altError && altData && altData.length > 0) {
            console.log(`✅ Alternative '${alt}' works! Found ${altData.length} files`)
            return
          }
        }
      }
    }

    if (data && data.length > 0) {
      console.log("📄 Files found:")
      data.forEach((file, index) => {
        const isImage = /\.(jpg|jpeg|png|gif|webp)$/i.test(file.name)
        console.log(`  ${index + 1}. ${file.name} ${isImage ? "🖼️" : "📄"} (${file.metadata?.size || "unknown"} bytes)`)
      })

      // Test URL construction for first image
      const imageFiles = data.filter((file) => /\.(jpg|jpeg|png|gif|webp)$/i.test(file.name))
      if (imageFiles.length > 0) {
        const firstImage = imageFiles[0]
        const testUrl = getPublicImageUrl("ainalmaarifa", `${folderName}/${firstImage.name}`)
        console.log(`🔗 Sample URL: ${testUrl}`)

        const isAccessible = await testImageUrl(testUrl)
        console.log(`🧪 URL accessibility test: ${isAccessible ? "✅ PASS" : "❌ FAIL"}`)
      }
    } else {
      console.log("📭 No files found in folder")
    }
  } catch (err) {
    console.error(`💥 Debug error for ${folderName}:`, err)
  }
}

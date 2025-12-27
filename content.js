// Production-ready Dhruv Alert Extension
// Detects when Dhruv Rathee YouTube videos are opened and plays alert sound

const TARGET_CHANNELS = ["UCkYQyvc_i9hXEo4xic9Hh2g"]  // Actual Dhruv Rathee channel ID (detected from console)

// Debug mode (set to true for development)
const DEBUG = true  // Changed to true for testing

// Logging utility
function log(...args) {
  if (DEBUG) {
    console.log("[DhruvAlert]", ...args)
  }
}

let hasPlayed = false
let lastUrl = location.href
let checkInterval = null

// Robust channel ID extraction with multiple fallback methods
function getChannelId() {
  try {
    // Method 1: Channel name link (most reliable)
    let el = document.querySelector('ytd-channel-name a[href*="/channel/"]')
    if (el) {
      const href = el.getAttribute("href")
      if (href && href.startsWith("/channel/")) {
        const id = href.replace("/channel/", "").split("?")[0]
        log("Channel ID found via method 1:", id)
        return id
      }
    }

    // Method 2: Any channel link in video metadata
    el = document.querySelector('a[href^="/channel/"]')
    if (el) {
      const href = el.getAttribute("href")
      if (href) {
        const id = href.replace("/channel/", "").split("?")[0]
        log("Channel ID found via method 2:", id)
        return id
      }
    }

    // Method 3: Check meta tags (fallback)
    const metaChannel = document.querySelector('meta[itemprop="channelId"]')
    if (metaChannel) {
      const id = metaChannel.getAttribute("content")
      log("Channel ID found via method 3:", id)
      return id
    }

    log("Channel ID not found")
    return null
  } catch (error) {
    log("Error extracting channel ID:", error)
    return null
  }
}

// Play sound with proper error handling
function playSound() {
  if (hasPlayed) {
    log("Sound already played for this video")
    return
  }

  try {
    hasPlayed = true
    const audioUrl = chrome.runtime.getURL("dhruv_sound.mp3")
    log("Playing sound from:", audioUrl)

    const audio = new Audio(audioUrl)
    audio.volume = 1.0

    audio.play()
      .then(() => {
        log("Sound played successfully")
      })
      .catch((error) => {
        log("Error playing sound:", error)
        // Reset flag so it can retry on next video
        hasPlayed = false
      })
  } catch (error) {
    log("Fatal error in playSound:", error)
    hasPlayed = false
  }
}

// Check if current video matches target channel
function checkVideo() {
  try {
    // Only check on watch pages
    if (!location.pathname.startsWith("/watch")) {
      return
    }

    const channelId = getChannelId()
    if (!channelId) {
      log("No channel ID found, skipping check")
      return
    }

    log("Checking channel:", channelId)

    if (TARGET_CHANNELS.includes(channelId)) {
      log("Match found! Playing sound...")
      playSound()
    } else {
      log("Channel does not match")
    }
  } catch (error) {
    log("Error in checkVideo:", error)
  }
}

// Initialize extension
function init() {
  log("Extension initialized on:", location.href)

  // Initial check after page loads
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      setTimeout(checkVideo, 1000) // Wait for YouTube to load channel info
    })
  } else {
    setTimeout(checkVideo, 1000)
  }

  // Watch for URL changes (YouTube SPA navigation)
  checkInterval = setInterval(() => {
    if (location.href !== lastUrl) {
      log("URL changed from", lastUrl, "to", location.href)
      lastUrl = location.href
      hasPlayed = false // Reset for new video
      setTimeout(checkVideo, 1000) // Wait for page to update
    }
  }, 500)

  log("URL watcher started")
}

// Cleanup on page unload
window.addEventListener("beforeunload", () => {
  if (checkInterval) {
    clearInterval(checkInterval)
    log("Cleanup: Interval cleared")
  }
})

// Start extension
init()

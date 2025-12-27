# Dhruv Alert - Chrome Extension

A Chrome extension that plays an alert sound when you open a Dhruv Rathee YouTube video.

## Features

- ✅ Automatic detection of Dhruv Rathee videos
- ✅ Plays alert sound when video opens
- ✅ Works with YouTube's SPA navigation
- ✅ Lightweight and fast
- ✅ No data collection or tracking

## Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the extension folder
6. Done! The extension is now active

## How It Works

- The extension monitors YouTube pages for video changes
- When a video from Dhruv Rathee's channel is detected, it plays an alert sound
- Uses channel ID matching for reliable detection (not title-based)

## Privacy

**This extension:**
- ✅ Runs entirely locally on your device
- ✅ Does NOT collect any data
- ✅ Does NOT send any information to external servers
- ✅ Does NOT track your browsing history
- ✅ Only reads YouTube page structure to detect channel IDs
- ✅ No permissions required (except web_accessible_resources for audio file)

**What it does:**
- Reads the current YouTube page's DOM to extract channel information
- Compares channel ID with target channel
- Plays local audio file if match is found

## Technical Details

- **Manifest Version:** 3
- **Content Script:** Injected into YouTube pages
- **Detection Method:** Channel ID matching (most reliable)
- **SPA Handling:** URL change detection with polling

## Troubleshooting

**Sound doesn't play?**
- Chrome may block autoplay. Click anywhere on the page once, then try again.
- Check browser console for errors (F12 → Console)
- Verify `dhruv_sound.mp3` file exists in extension folder

**Not detecting videos?**
- Make sure you're on a video watch page (`/watch?v=...`)
- Channel ID might have changed (check console logs if DEBUG mode enabled)

## Development

To enable debug logging, edit `content.js` and set:
```javascript
const DEBUG = true
```

## License

Free to use and modify.

## Support

For issues or questions, check the code comments or enable DEBUG mode for detailed logs.


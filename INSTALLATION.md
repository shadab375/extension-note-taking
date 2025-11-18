# 🚀 Quick Installation Guide

Follow these steps to install the YouTube Note Taker extension in Chrome.

## Step 1: Add Icons (Required)

Before loading the extension, you need to add icon files:

1. Go to the `icons` folder
2. Add these three PNG files:
   - `icon16.png` (16x16 pixels)
   - `icon48.png` (48x48 pixels)
   - `icon128.png` (128x128 pixels)

**Quick Solution:** Visit [favicon.io/emoji-favicons](https://favicon.io/emoji-favicons/), choose the 📝 emoji, download, and rename the files.

## Step 2: Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in the address bar
   - OR click Menu (⋮) → More Tools → Extensions

2. **Enable Developer Mode**
   - Look for the toggle switch in the top-right corner
   - Click it to turn ON "Developer mode"

3. **Load the Extension**
   - Click the "Load unpacked" button (top-left)
   - Navigate to and select this folder: `/Users/shadab/Desktop/extension note taking`
   - Click "Select" or "Open"

4. **Verify Installation**
   - You should see "YouTube Note Taker" appear in your extensions list
   - If there are errors, check that all files are present and icons are added

## Step 3: Pin the Extension (Optional)

1. Click the puzzle piece icon (🧩) in Chrome toolbar
2. Find "YouTube Note Taker" in the list
3. Click the pin icon to keep it visible

## Step 4: Test It Out!

1. Go to YouTube.com
2. Open any video
3. Look for the note icon (📝) on the right side
4. Click it to start taking notes!

## Troubleshooting

### "Manifest file is missing or unreadable"
- Make sure you selected the correct folder
- Check that `manifest.json` exists in the folder

### "Could not load icon"
- Add the required icon files (see Step 1)
- Or temporarily comment out the icons section in manifest.json

### Extension not showing on YouTube
- Refresh the YouTube page (F5)
- Check that the extension is enabled in `chrome://extensions/`
- Make sure you're on a video page, not the home page

### Notes not saving
- Check the extension has "Storage" permission
- Open console (F12) to check for errors

## Need Help?

Check the full README.md for detailed documentation and troubleshooting.

---

**That's it! You're ready to take notes on YouTube! 📝**


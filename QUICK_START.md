# ⚡ Quick Start Guide

Get up and running with YouTube Note Taker in 5 minutes!

## Prerequisites
- Google Chrome browser
- YouTube account (not required, but recommended)

## Installation (2 minutes)

### Step 1: Get Icons
**Option A - Use Emoji (Fastest)**
1. Visit https://favicon.io/emoji-favicons/
2. Search for "📝" (memo emoji)
3. Click "Download"
4. Extract the ZIP
5. Copy `favicon-16x16.png`, `favicon-32x32.png`, and `android-chrome-192x192.png`
6. Rename them to `icon16.png`, `icon48.png`, and `icon128.png`
7. Place them in the `icons` folder

**Option B - Skip Icons (For Testing)**
You can temporarily comment out the icons section in `manifest.json` to test without icons.

### Step 2: Load Extension
1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in top-right)
3. Click "Load unpacked"
4. Select the `/Users/shadab/Desktop/extension note taking` folder
5. Done! ✅

## First Use (3 minutes)

### Take Your First Note

1. **Go to YouTube**
   ```
   https://youtube.com
   ```

2. **Open any video**
   - Search for a tutorial or lecture
   - Click to play the video

3. **Open the note sidebar**
   - Look for the 📝 icon on the right side of the page
   - Click it to expand the sidebar

4. **Add a note**
   - Type your note in the text area
   - The current timestamp is automatically captured
   - Click "Add Note" or press `Ctrl/Cmd + Enter`

5. **Test clicking timestamps**
   - Click the timestamp button on your note
   - The video should jump to that moment!

### Download Your Notes

1. **While watching the video:**
   - Click the download icon (⬇️) in the sidebar header
   - Choose to save as Markdown

2. **Open the downloaded file:**
   - Go to your Downloads folder
   - Open the `.md` file in any text editor
   - See your notes with timestamps!

### View All Notes

1. **Click the extension icon** in Chrome toolbar (top-right)
2. **Click "View All Notes"**
3. **Browse your notes** from all videos
4. **Use the search box** to find specific notes

## Usage Tips

### Keyboard Shortcuts
- `Ctrl/Cmd + Enter` - Add note (when textarea is focused)
- `F5` - Refresh page if sidebar doesn't appear

### Best Practices
1. **Take notes at key moments** - Don't try to write everything
2. **Be specific** - Include context in your notes
3. **Review regularly** - Click "View All Notes" to review
4. **Export often** - Download notes as backup
5. **Use timestamps** - Click them to review concepts

### Example Note-Taking Flow

**Watching a coding tutorial:**

```
00:02:15 - "Introduction to React hooks"
Setup: npm install react

00:15:30 - "useState hook explained"
const [count, setCount] = useState(0)
Important: State updates are async!

00:28:45 - "useEffect for side effects"
Runs after every render by default
Add dependency array to control

00:45:00 - "Custom hooks pattern"
Start with "use" prefix
Can call other hooks inside
```

## Features at a Glance

| Feature | How to Use |
|---------|------------|
| **Add Note** | Type in sidebar, click "Add Note" |
| **Jump to Time** | Click timestamp button on any note |
| **Delete Note** | Click trash icon on note |
| **Download Notes** | Click download icon in sidebar |
| **View All** | Click extension icon → "View All Notes" |
| **Search** | Use search box on All Notes page |
| **Export All** | Click extension icon → "Export All Notes" |

## Common Questions

### Q: Where are my notes saved?
**A:** Locally on your computer using Chrome's storage. They're private and don't leave your device.

### Q: Can I use this on mobile?
**A:** Not yet - this is a Chrome desktop extension only.

### Q: Will notes sync across devices?
**A:** Not currently. Export notes from one device and import on another (v2 feature).

### Q: What happens if I uninstall the extension?
**A:** Your notes will be deleted. Export them first as backup!

### Q: Can I edit existing notes?
**A:** Not in v1.0. You can delete and recreate them. Edit feature coming in v2!

### Q: Does this work on other video platforms?
**A:** Only YouTube for now. Let us know if you want support for other platforms!

## Troubleshooting

### Sidebar not appearing?
- Refresh the page (F5)
- Make sure you're on a VIDEO page (not home)
- Check extension is enabled in `chrome://extensions/`

### Notes not saving?
- Check browser console (F12) for errors
- Verify storage permission in manifest
- Try reinstalling the extension

### Download not working?
- Check browser download settings
- Disable popup blockers
- Try right-click → Save As

## Next Steps

Now that you're set up:

1. ✅ **Take notes on your favorite tutorials**
2. ✅ **Build your knowledge base**
3. ✅ **Review and export regularly**
4. ✅ **Share feedback for improvements**

## Need More Help?

- 📖 Read the full [README.md](README.md)
- 🔧 Check [INSTALLATION.md](INSTALLATION.md) for detailed setup
- 🧠 Read [HOW_IT_WORKS.md](HOW_IT_WORKS.md) for technical details

---

**Happy Learning! 🎓📝**

Start taking notes on YouTube and never forget important concepts again!


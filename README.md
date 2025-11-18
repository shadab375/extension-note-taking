# 📝 YouTube Note Taker

A Chrome extension that adds Udemy-style note-taking functionality to YouTube videos. Take timestamped notes while watching videos, click timestamps to jump to specific moments, and download your notes in Markdown format.

![Extension Version](https://img.shields.io/badge/version-1.0.0-blue)
![Chrome](https://img.shields.io/badge/Chrome-Extension-green)

## ✨ Features

- **📌 Timestamped Notes** - Automatically capture current video timestamp with each note
- **🎯 Click to Jump** - Click any timestamp to jump directly to that moment in the video
- **💾 Local Storage** - All notes stored locally using Chrome Storage API (private & fast)
- **⬇️ Download Notes** - Export notes for any video in Markdown or JSON format
- **🔍 Search & Browse** - View and search all your notes across all videos
- **🎨 Clean UI** - Beautiful sidebar that matches YouTube's dark theme
- **⚡ Keyboard Shortcuts** - Ctrl/Cmd + Enter to quickly add notes
- **🔄 Auto-Save** - Notes are automatically saved as you create them

## 📸 Screenshots

The extension adds a collapsible sidebar to YouTube video pages with:
- Note input area with current timestamp display
- List of all notes for the current video
- Download button to export notes
- Clean, YouTube-themed interface

## 🚀 Installation

### Method 1: Load Unpacked Extension (Developer Mode)

1. **Download the extension files**
   - Clone this repository or download as ZIP
   ```bash
   git clone <your-repo-url>
   cd extension-note-taking
   ```

2. **Add extension icons** (see Icons section below)

3. **Open Chrome Extensions page**
   - Go to `chrome://extensions/`
   - Or click Menu (⋮) → Extensions → Manage Extensions

4. **Enable Developer Mode**
   - Toggle the "Developer mode" switch in the top-right corner

5. **Load the extension**
   - Click "Load unpacked"
   - Select the `extension note taking` folder
   - The extension should now appear in your extensions list

6. **Pin the extension** (optional)
   - Click the puzzle icon in Chrome toolbar
   - Click the pin icon next to "YouTube Note Taker"

### Method 2: Chrome Web Store (Coming Soon)
_This extension will be published to the Chrome Web Store in the future._

## 🎯 How to Use

### Taking Notes

1. **Open any YouTube video**
   - Navigate to any YouTube video page
   - You'll see a note icon (📝) on the right side of the screen

2. **Open the note-taking sidebar**
   - Click the note icon to expand the sidebar

3. **Add a note**
   - Type your note in the text area
   - The current video timestamp is automatically captured
   - Click "Add Note" or press Ctrl/Cmd + Enter

4. **View your notes**
   - All notes for the current video appear below
   - Click any timestamp to jump to that moment in the video

### Managing Notes

- **Jump to timestamp**: Click the timestamp button on any note
- **Delete a note**: Click the trash icon on any note
- **Download notes**: Click the download icon in the sidebar header

### Viewing All Notes

1. **Click the extension icon** in Chrome toolbar
2. **Click "View All Notes"** to see notes from all videos
3. **Search notes** using the search box
4. **Download individual videos** or export everything

## 📥 Downloading Notes

### Single Video Download
- Click the download button (⬇️) in the sidebar while watching a video
- Choose between Markdown (.md) or JSON (.json) format
- File is saved to your Downloads folder

### Export All Notes
- Click the extension icon → "Export All Notes"
- Downloads a comprehensive Markdown file with all your notes

### Downloaded File Format

**Markdown Format:**
```markdown
# Video Title

**Channel:** Channel Name
**Video URL:** https://youtube.com/watch?v=...
**Downloaded:** Date and time
**Total Notes:** X

---

## Note 1 - [00:02:30]

Your note content here

*Created: Timestamp*

---
```

**JSON Format:**
```json
{
  "videoId": "...",
  "videoTitle": "...",
  "channelName": "...",
  "videoUrl": "...",
  "notes": [
    {
      "id": "...",
      "timestamp": 150,
      "content": "Note text",
      "createdAt": "2025-11-18T..."
    }
  ]
}
```

## 🗂️ Data Storage

### Where are notes stored?
- **Locally on your computer** using Chrome's Storage API
- **Location**: Chrome profile folder (managed by Chrome)
- **Access**: Only you can access your notes (not sent anywhere)
- **Capacity**: Up to 10MB (plenty for text notes)

### Storage Structure
```javascript
{
  "notes": {
    "video_id_1": {
      "videoId": "...",
      "videoTitle": "...",
      "channelName": "...",
      "videoUrl": "...",
      "notes": [...]
    }
  }
}
```

### Backup Your Notes
- Use the "Export All Notes" feature regularly
- Keep downloaded files as backup
- Notes persist as long as the extension is installed

## 🎨 Icons

The extension requires icon files in three sizes. You can:

1. **Create your own icons** or use a free icon generator
2. **Place them in the `icons` folder**:
   ```
   icons/
   ├── icon16.png   (16x16 pixels)
   ├── icon48.png   (48x48 pixels)
   └── icon128.png  (128x128 pixels)
   ```

### Quick Icon Solution

Create a simple icon using this SVG (convert to PNG at different sizes):

```svg
<svg width="128" height="128" xmlns="http://www.w3.org/2000/svg">
  <rect width="128" height="128" rx="20" fill="#FF0000"/>
  <text x="50%" y="50%" text-anchor="middle" dy=".3em" 
        font-size="72" fill="white">📝</text>
</svg>
```

Or use online tools:
- [Favicon.io](https://favicon.io) - Convert emoji to icons
- [Canva](https://canva.com) - Design custom icons

## 🛠️ Technical Details

### Technologies Used
- **Manifest V3** - Latest Chrome extension standard
- **Vanilla JavaScript** - No frameworks, lightweight
- **Chrome Storage API** - Local data storage
- **Content Scripts** - Inject UI into YouTube pages
- **CSS3** - Modern, responsive styling

### File Structure
```
extension note taking/
├── manifest.json       # Extension configuration
├── content.js          # Main logic, injected into YouTube
├── styles.css          # Sidebar and UI styles
├── popup.html          # Extension popup interface
├── popup.js            # Popup logic and stats
├── all-notes.html      # View all notes page
├── all-notes.js        # All notes page logic
├── icons/              # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md           # This file
```

### Browser Compatibility
- ✅ Chrome 88+
- ✅ Microsoft Edge 88+
- ✅ Brave Browser
- ✅ Other Chromium-based browsers

## 🐛 Troubleshooting

### Extension not appearing on YouTube
- Refresh the YouTube page (F5)
- Check if extension is enabled in `chrome://extensions/`
- Make sure you're on a video page (not home page)

### Notes not saving
- Check storage permissions in manifest.json
- Inspect console for errors (Right-click → Inspect)
- Try reinstalling the extension

### Download button not working
- Check browser's download settings
- Ensure popups are not blocked
- Try a different video

### Sidebar overlapping content
- Collapse the sidebar when not in use
- Adjust your browser zoom level
- Report issue if persistent

## 🔒 Privacy

- **No data collection** - Everything stays on your device
- **No external servers** - No data sent anywhere
- **No tracking** - No analytics or telemetry
- **Open source** - Review the code yourself

## 📝 Changelog

### Version 1.0.0 (2025-11-18)
- Initial release
- Timestamped note-taking
- Local storage
- Markdown/JSON export
- Search and browse all notes
- Clean, YouTube-themed UI

## 🚀 Future Features

- [ ] Rich text formatting (bold, italic, lists)
- [ ] Screenshot capture with notes
- [ ] Tags and categories
- [ ] Cloud sync (optional)
- [ ] Export to PDF
- [ ] Keyboard shortcuts customization
- [ ] Dark/Light theme toggle
- [ ] Note sharing

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - Feel free to use and modify as needed.

## 👨‍💻 Author

Created with ❤️ for better YouTube learning experience

## 🙏 Acknowledgments

- Inspired by Udemy's note-taking feature
- YouTube for the amazing platform
- Chrome Extension documentation

---

**Enjoy taking notes on YouTube! 📝🎥**

If you find this useful, consider giving it a ⭐ on GitHub!


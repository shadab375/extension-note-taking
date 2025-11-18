// YouTube Note Taker - Content Script

let notesSidebar = null;
let isExpanded = false;
let currentVideoId = null;

// Wait for YouTube video player to load
function initializeExtension() {
  const videoId = getYouTubeVideoId();
  
  if (videoId && videoId !== currentVideoId) {
    currentVideoId = videoId;
    
    if (!notesSidebar) {
      createNotesSidebar();
    }
    
    loadNotesForVideo(videoId);
  }
}

// Extract YouTube video ID from URL
function getYouTubeVideoId() {
  const urlParams = new URLSearchParams(window.location.search);
  return urlParams.get('v');
}

// Get current video player reference
function getVideoPlayer() {
  return document.querySelector('video');
}

// Get current video timestamp
function getCurrentTimestamp() {
  const video = getVideoPlayer();
  return video ? Math.floor(video.currentTime) : 0;
}

// Format seconds to MM:SS or HH:MM:SS
function formatTimestamp(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

// Create the notes sidebar UI
function createNotesSidebar() {
  const sidebar = document.createElement('div');
  sidebar.id = 'yt-notes-sidebar';
  sidebar.className = 'yt-notes-collapsed';
  
  sidebar.innerHTML = `
    <div class="yt-notes-toggle" id="yt-notes-toggle">
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path>
        <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path>
      </svg>
    </div>
    
    <div class="yt-notes-content" id="yt-notes-content">
      <div class="yt-notes-header">
        <h3>📝 Notes</h3>
        <div class="yt-notes-actions">
          <button id="yt-notes-download" class="yt-notes-btn-icon" title="Download Notes">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
              <polyline points="7 10 12 15 17 10"></polyline>
              <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
          </button>
          <button id="yt-notes-close" class="yt-notes-btn-icon" title="Close">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>
      
      <div class="yt-notes-input-section">
        <div class="yt-notes-timestamp-display" id="yt-notes-timestamp-display">00:00</div>
        <textarea 
          id="yt-notes-textarea" 
          placeholder="Take a note at current timestamp..."
          rows="3"
        ></textarea>
        <button id="yt-notes-add" class="yt-notes-btn-primary">
          Add Note
        </button>
      </div>
      
      <div class="yt-notes-list" id="yt-notes-list">
        <div class="yt-notes-empty">No notes yet. Start taking notes!</div>
      </div>
    </div>
  `;
  
  document.body.appendChild(sidebar);
  notesSidebar = sidebar;
  
  // Event listeners
  document.getElementById('yt-notes-toggle').addEventListener('click', toggleSidebar);
  document.getElementById('yt-notes-close').addEventListener('click', toggleSidebar);
  document.getElementById('yt-notes-add').addEventListener('click', addNote);
  document.getElementById('yt-notes-download').addEventListener('click', downloadNotes);
  
  // Update timestamp display
  const textarea = document.getElementById('yt-notes-textarea');
  textarea.addEventListener('focus', updateTimestampDisplay);
  
  // Add note on Ctrl/Cmd + Enter
  textarea.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      addNote();
    }
  });
}

// Update timestamp display
function updateTimestampDisplay() {
  const timestamp = getCurrentTimestamp();
  const display = document.getElementById('yt-notes-timestamp-display');
  if (display) {
    display.textContent = formatTimestamp(timestamp);
  }
}

// Toggle sidebar open/close
function toggleSidebar() {
  isExpanded = !isExpanded;
  notesSidebar.className = isExpanded ? 'yt-notes-expanded' : 'yt-notes-collapsed';
}

// Add a new note
async function addNote() {
  const textarea = document.getElementById('yt-notes-textarea');
  const content = textarea.value.trim();
  
  if (!content) {
    alert('Please enter a note!');
    return;
  }
  
  const timestamp = getCurrentTimestamp();
  const videoId = currentVideoId;
  
  const note = {
    id: Date.now().toString(),
    timestamp: timestamp,
    content: content,
    createdAt: new Date().toISOString()
  };
  
  // Save to storage
  await saveNote(videoId, note);
  
  // Clear textarea
  textarea.value = '';
  
  // Reload notes
  loadNotesForVideo(videoId);
}

// Save note to storage
async function saveNote(videoId, note) {
  return new Promise((resolve) => {
    chrome.storage.local.get(['notes'], (result) => {
      const allNotes = result.notes || {};
      
      if (!allNotes[videoId]) {
        // Get video metadata
        const videoTitle = document.querySelector('h1.ytd-watch-metadata yt-formatted-string')?.textContent || 'Unknown Video';
        const channelName = document.querySelector('ytd-channel-name a')?.textContent || 'Unknown Channel';
        
        allNotes[videoId] = {
          videoId: videoId,
          videoTitle: videoTitle,
          channelName: channelName,
          videoUrl: window.location.href,
          notes: []
        };
      }
      
      allNotes[videoId].notes.push(note);
      allNotes[videoId].lastUpdated = new Date().toISOString();
      
      chrome.storage.local.set({ notes: allNotes }, () => {
        resolve();
      });
    });
  });
}

// Load notes for current video
function loadNotesForVideo(videoId) {
  chrome.storage.local.get(['notes'], (result) => {
    const allNotes = result.notes || {};
    const videoData = allNotes[videoId];
    
    const notesList = document.getElementById('yt-notes-list');
    
    if (!videoData || !videoData.notes || videoData.notes.length === 0) {
      notesList.innerHTML = '<div class="yt-notes-empty">No notes yet. Start taking notes!</div>';
      return;
    }
    
    // Sort notes by timestamp
    const sortedNotes = videoData.notes.sort((a, b) => a.timestamp - b.timestamp);
    
    notesList.innerHTML = sortedNotes.map(note => `
      <div class="yt-notes-item" data-note-id="${note.id}">
        <div class="yt-notes-item-header">
          <button class="yt-notes-timestamp-btn" data-timestamp="${note.timestamp}">
            ⏱️ ${formatTimestamp(note.timestamp)}
          </button>
          <button class="yt-notes-delete-btn" data-note-id="${note.id}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <polyline points="3 6 5 6 21 6"></polyline>
              <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            </svg>
          </button>
        </div>
        <div class="yt-notes-item-content">${escapeHtml(note.content)}</div>
      </div>
    `).join('');
    
    // Add event listeners to timestamp buttons
    notesList.querySelectorAll('.yt-notes-timestamp-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const timestamp = parseInt(btn.dataset.timestamp);
        jumpToTimestamp(timestamp);
      });
    });
    
    // Add event listeners to delete buttons
    notesList.querySelectorAll('.yt-notes-delete-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const noteId = btn.dataset.noteId;
        deleteNote(videoId, noteId);
      });
    });
  });
}

// Jump to timestamp in video
function jumpToTimestamp(timestamp) {
  const video = getVideoPlayer();
  if (video) {
    video.currentTime = timestamp;
    video.play();
  }
}

// Delete a note
async function deleteNote(videoId, noteId) {
  if (!confirm('Delete this note?')) {
    return;
  }
  
  chrome.storage.local.get(['notes'], (result) => {
    const allNotes = result.notes || {};
    
    if (allNotes[videoId] && allNotes[videoId].notes) {
      allNotes[videoId].notes = allNotes[videoId].notes.filter(note => note.id !== noteId);
      allNotes[videoId].lastUpdated = new Date().toISOString();
      
      chrome.storage.local.set({ notes: allNotes }, () => {
        loadNotesForVideo(videoId);
      });
    }
  });
}

// Download notes for current video
function downloadNotes() {
  const videoId = currentVideoId;
  
  chrome.storage.local.get(['notes'], (result) => {
    const allNotes = result.notes || {};
    const videoData = allNotes[videoId];
    
    if (!videoData || !videoData.notes || videoData.notes.length === 0) {
      alert('No notes to download!');
      return;
    }
    
    // Generate markdown format
    let markdown = `# ${videoData.videoTitle}\n\n`;
    markdown += `**Channel:** ${videoData.channelName}\n`;
    markdown += `**Video URL:** ${videoData.videoUrl}\n`;
    markdown += `**Downloaded:** ${new Date().toLocaleString()}\n`;
    markdown += `**Total Notes:** ${videoData.notes.length}\n\n`;
    markdown += `---\n\n`;
    
    // Sort notes by timestamp
    const sortedNotes = videoData.notes.sort((a, b) => a.timestamp - b.timestamp);
    
    sortedNotes.forEach((note, index) => {
      markdown += `## Note ${index + 1} - [${formatTimestamp(note.timestamp)}]\n\n`;
      markdown += `${note.content}\n\n`;
      markdown += `*Created: ${new Date(note.createdAt).toLocaleString()}*\n\n`;
      markdown += `---\n\n`;
    });
    
    // Create download
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${sanitizeFilename(videoData.videoTitle)}_notes.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  });
}

// Sanitize filename
function sanitizeFilename(filename) {
  return filename.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 50);
}

// Escape HTML
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeExtension);
} else {
  initializeExtension();
}

// Re-initialize when navigating to new video (YouTube is SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    setTimeout(initializeExtension, 1000);
  }
}).observe(document, { subtree: true, childList: true });


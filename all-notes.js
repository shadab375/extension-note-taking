// All notes page script

let allNotesData = {};

// Load all notes
chrome.storage.local.get(['notes'], (result) => {
  allNotesData = result.notes || {};
  renderNotes(allNotesData);
});

// Render notes
function renderNotes(notesData, searchTerm = '') {
  const container = document.getElementById('notes-container');
  
  const videos = Object.values(notesData);
  
  if (videos.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>No notes yet!</h2>
        <p>Start watching YouTube videos and taking notes.</p>
      </div>
    `;
    return;
  }
  
  // Filter by search term
  let filteredVideos = videos;
  if (searchTerm) {
    filteredVideos = videos.filter(videoData => {
      const titleMatch = videoData.videoTitle.toLowerCase().includes(searchTerm.toLowerCase());
      const notesMatch = videoData.notes.some(note => 
        note.content.toLowerCase().includes(searchTerm.toLowerCase())
      );
      return titleMatch || notesMatch;
    });
  }
  
  if (filteredVideos.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <h2>No results found</h2>
        <p>Try a different search term.</p>
      </div>
    `;
    return;
  }
  
  // Sort by last updated
  filteredVideos.sort((a, b) => {
    return new Date(b.lastUpdated || 0) - new Date(a.lastUpdated || 0);
  });
  
  container.innerHTML = filteredVideos.map(videoData => {
    const sortedNotes = (videoData.notes || []).sort((a, b) => a.timestamp - b.timestamp);
    
    return `
      <div class="video-card">
        <div class="video-header">
          <div class="video-info">
            <h2>${escapeHtml(videoData.videoTitle)}</h2>
            <div class="video-meta">📺 ${escapeHtml(videoData.channelName)}</div>
            <div class="video-meta">📝 ${sortedNotes.length} note${sortedNotes.length !== 1 ? 's' : ''}</div>
          </div>
          <div class="video-actions">
            <button class="btn btn-primary" onclick="openVideo('${videoData.videoUrl}')">
              Open Video
            </button>
            <button class="btn btn-secondary" onclick="downloadVideoNotes('${videoData.videoId}')">
              Download
            </button>
          </div>
        </div>
        
        <div class="notes-grid">
          ${sortedNotes.map(note => `
            <div class="note-item">
              <div class="note-timestamp">${formatTimestamp(note.timestamp)}</div>
              <div class="note-content">${escapeHtml(note.content)}</div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }).join('');
}

// Search functionality
document.getElementById('search-box').addEventListener('input', (e) => {
  renderNotes(allNotesData, e.target.value);
});

// Open video
function openVideo(url) {
  chrome.tabs.create({ url });
}

// Download notes for specific video
function downloadVideoNotes(videoId) {
  const videoData = allNotesData[videoId];
  
  if (!videoData || !videoData.notes || videoData.notes.length === 0) {
    alert('No notes to download!');
    return;
  }
  
  // Generate markdown
  let markdown = `# ${videoData.videoTitle}\n\n`;
  markdown += `**Channel:** ${videoData.channelName}\n`;
  markdown += `**Video URL:** ${videoData.videoUrl}\n`;
  markdown += `**Downloaded:** ${new Date().toLocaleString()}\n`;
  markdown += `**Total Notes:** ${videoData.notes.length}\n\n`;
  markdown += `---\n\n`;
  
  const sortedNotes = videoData.notes.sort((a, b) => a.timestamp - b.timestamp);
  
  sortedNotes.forEach((note, index) => {
    markdown += `## Note ${index + 1} - [${formatTimestamp(note.timestamp)}]\n\n`;
    markdown += `${note.content}\n\n`;
    markdown += `*Created: ${new Date(note.createdAt).toLocaleString()}*\n\n`;
    markdown += `---\n\n`;
  });
  
  // Download
  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${sanitizeFilename(videoData.videoTitle)}_notes.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

// Helper functions
function formatTimestamp(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}

function sanitizeFilename(filename) {
  return filename.replace(/[^a-z0-9]/gi, '_').toLowerCase().substring(0, 50);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}


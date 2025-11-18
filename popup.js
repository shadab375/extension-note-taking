// Popup script

// Load statistics
chrome.storage.local.get(['notes'], (result) => {
  const allNotes = result.notes || {};
  const videoCount = Object.keys(allNotes).length;
  let noteCount = 0;
  
  Object.values(allNotes).forEach(videoData => {
    if (videoData.notes) {
      noteCount += videoData.notes.length;
    }
  });
  
  document.getElementById('total-videos').textContent = videoCount;
  document.getElementById('total-notes').textContent = noteCount;
});

// View all notes button
document.getElementById('view-all-notes').addEventListener('click', () => {
  chrome.tabs.create({ url: 'all-notes.html' });
});

// Export all notes button
document.getElementById('export-all').addEventListener('click', () => {
  chrome.storage.local.get(['notes'], (result) => {
    const allNotes = result.notes || {};
    
    if (Object.keys(allNotes).length === 0) {
      alert('No notes to export!');
      return;
    }
    
    // Create a comprehensive markdown export
    let markdown = `# YouTube Notes Export\n\n`;
    markdown += `**Exported:** ${new Date().toLocaleString()}\n`;
    markdown += `**Total Videos:** ${Object.keys(allNotes).length}\n\n`;
    markdown += `---\n\n`;
    
    Object.values(allNotes).forEach((videoData, index) => {
      markdown += `# ${index + 1}. ${videoData.videoTitle}\n\n`;
      markdown += `**Channel:** ${videoData.channelName}\n`;
      markdown += `**Video URL:** ${videoData.videoUrl}\n`;
      markdown += `**Total Notes:** ${videoData.notes ? videoData.notes.length : 0}\n\n`;
      
      if (videoData.notes && videoData.notes.length > 0) {
        const sortedNotes = videoData.notes.sort((a, b) => a.timestamp - b.timestamp);
        
        sortedNotes.forEach((note, noteIndex) => {
          markdown += `## ${noteIndex + 1}. [${formatTimestamp(note.timestamp)}]\n\n`;
          markdown += `${note.content}\n\n`;
        });
      }
      
      markdown += `---\n\n`;
    });
    
    // Download
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `youtube_notes_all_${Date.now()}.md`;
    a.click();
    URL.revokeObjectURL(url);
  });
});

// Helper function
function formatTimestamp(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  
  if (hours > 0) {
    return `${hours}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }
  return `${minutes}:${String(secs).padStart(2, '0')}`;
}


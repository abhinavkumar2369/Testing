// API Base URL
const API_BASE_URL = window.location.origin;

// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const browseBtn = document.getElementById('browseBtn');
const uploadProgress = document.getElementById('uploadProgress');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const filesContainer = document.getElementById('filesContainer');
const refreshBtn = document.getElementById('refreshBtn');
const notification = document.getElementById('notification');

// Event Listeners
browseBtn.addEventListener('click', () => fileInput.click());
fileInput.addEventListener('change', handleFileSelect);
refreshBtn.addEventListener('click', loadFiles);

// Drag and Drop
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', () => {
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        uploadFile(files[0]);
    }
});

uploadArea.addEventListener('click', (e) => {
    if (e.target === uploadArea || e.target.closest('.upload-icon') || e.target.closest('p')) {
        fileInput.click();
    }
});

// Handle File Selection
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        uploadFile(file);
    }
}

// Upload File
async function uploadFile(file) {
    const formData = new FormData();
    formData.append('file', file);

    try {
        uploadProgress.classList.remove('hidden');
        progressFill.style.width = '0%';
        progressText.textContent = 'Uploading...';

        const xhr = new XMLHttpRequest();

        // Progress tracking
        xhr.upload.addEventListener('progress', (e) => {
            if (e.lengthComputable) {
                const percentComplete = (e.loaded / e.total) * 100;
                progressFill.style.width = percentComplete + '%';
                progressText.textContent = `Uploading... ${Math.round(percentComplete)}%`;
            }
        });

        xhr.addEventListener('load', () => {
            if (xhr.status === 200) {
                const response = JSON.parse(xhr.responseText);
                progressFill.style.width = '100%';
                progressText.textContent = 'Upload complete!';
                showNotification('File uploaded successfully!', 'success');
                
                setTimeout(() => {
                    uploadProgress.classList.add('hidden');
                    fileInput.value = '';
                    loadFiles();
                }, 1500);
            } else {
                throw new Error('Upload failed');
            }
        });

        xhr.addEventListener('error', () => {
            throw new Error('Upload failed');
        });

        xhr.open('POST', `${API_BASE_URL}/api/upload`);
        xhr.send(formData);

    } catch (error) {
        console.error('Upload error:', error);
        showNotification('Failed to upload file', 'error');
        uploadProgress.classList.add('hidden');
    }
}

// Load Files
async function loadFiles() {
    try {
        filesContainer.innerHTML = '<p class="loading">Loading files...</p>';
        
        const response = await fetch(`${API_BASE_URL}/api/files`);
        const data = await response.json();

        if (data.success && data.files.length > 0) {
            renderFiles(data.files);
        } else {
            filesContainer.innerHTML = `
                <div class="empty-state">
                    <div class="empty-state-icon">📭</div>
                    <p>No documents yet. Upload your first file!</p>
                </div>
            `;
        }
    } catch (error) {
        console.error('Error loading files:', error);
        filesContainer.innerHTML = `
            <div class="empty-state">
                <p style="color: #ff4757;">Failed to load files. Please try again.</p>
            </div>
        `;
        showNotification('Failed to load files', 'error');
    }
}

// Render Files
function renderFiles(files) {
    filesContainer.innerHTML = '';
    
    files.forEach(file => {
        const fileCard = document.createElement('div');
        fileCard.className = 'file-card';
        
        const fileName = decodeURIComponent(file.key.split('-').slice(1).join('-') || file.key);
        const fileSize = formatFileSize(file.size);
        const lastModified = new Date(file.lastModified).toLocaleString();
        
        fileCard.innerHTML = `
            <div class="file-info">
                <div class="file-name">${fileName}</div>
                <div class="file-meta">
                    Size: ${fileSize} | Modified: ${lastModified}
                </div>
            </div>
            <div class="file-actions">
                <button class="btn btn-download" onclick="downloadFile('${encodeURIComponent(file.key)}')" title="Download">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                </button>
                <button class="btn btn-danger" onclick="deleteFile('${encodeURIComponent(file.key)}')" title="Delete">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        <line x1="10" y1="11" x2="10" y2="17"></line>
                        <line x1="14" y1="11" x2="14" y2="17"></line>
                    </svg>
                </button>
            </div>
        `;
        
        filesContainer.appendChild(fileCard);
    });
}

// Download File
async function downloadFile(key) {
    try {
        const decodedKey = decodeURIComponent(key);
        window.open(`${API_BASE_URL}/api/download/${decodedKey}`, '_blank');
        showNotification('Download started', 'success');
    } catch (error) {
        console.error('Download error:', error);
        showNotification('Failed to download file', 'error');
    }
}

// Delete File
async function deleteFile(key) {
    if (!confirm('Are you sure you want to delete this file?')) {
        return;
    }

    try {
        const decodedKey = decodeURIComponent(key);
        const response = await fetch(`${API_BASE_URL}/api/delete/${decodedKey}`, {
            method: 'DELETE'
        });

        const data = await response.json();

        if (data.success) {
            showNotification('File deleted successfully', 'success');
            loadFiles();
        } else {
            throw new Error('Delete failed');
        }
    } catch (error) {
        console.error('Delete error:', error);
        showNotification('Failed to delete file', 'error');
    }
}

// Format File Size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

// Show Notification
function showNotification(message, type = 'success') {
    notification.textContent = message;
    notification.className = `notification ${type}`;
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// Load files on page load
loadFiles();

const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');
const YtDlpWrap = require('yt-dlp-wrap').default;

let mainWindow;
let ytDlp;

// Initialize yt-dlp
async function initYtDlp() {
    try {
        ytDlp = new YtDlpWrap('yt-dlp');
    } catch (error) {
        console.error('Failed to initialize yt-dlp:', error);
    }
}

function createWindow() {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false
        },
        icon: path.join(__dirname, 'icon.png')
    });

    mainWindow.loadFile('index.html');
    mainWindow.setMenu(null);
    
    // Open DevTools in development
    // mainWindow.webContents.openDevTools();
}

app.whenReady().then(async () => {
    await initYtDlp();
    createWindow();

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

// IPC Handlers for YouTube data fetching

// Get channel info
ipcMain.handle('get-channel-info', async (event, channelUrl) => {
    try {
        const args = [
            '--dump-json',
            '--no-download',
            '--flat-playlist',
            '--playlist-end', '1',
            channelUrl
        ];

        const result = await ytDlp.exec(args);
        const output = result.stdout || result;
        
        // Parse the JSON output
        let channelData;
        try {
            // yt-dlp outputs JSON that we need to parse
            const jsonMatch = output.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                channelData = JSON.parse(jsonMatch[0]);
            }
        } catch (e) {
            throw new Error('Failed to parse channel data');
        }

        return {
            success: true,
            data: channelData
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
});

// Get channel videos
ipcMain.handle('get-channel-videos', async (event, channelUrl, limit = 50) => {
    try {
        const args = [
            '--dump-json',
            '--no-download',
            '--flat-playlist',
            `--playlist-end=${limit}`,
            channelUrl
        ];

        const result = await ytDlp.exec(args);
        const lines = result.stdout.split('\n').filter(line => line.trim());
        
        const videos = [];
        for (const line of lines) {
            try {
                const videoData = JSON.parse(line);
                videos.push(videoData);
            } catch (e) {
                // Skip invalid JSON lines
            }
        }

        return {
            success: true,
            data: videos
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
});

// Get video details with thumbnail
ipcMain.handle('get-video-details', async (event, videoUrl) => {
    try {
        const args = [
            '--dump-json',
            '--no-download',
            '--embed-thumbnail',
            videoUrl
        ];

        const result = await ytDlp.exec(args);
        const output = result.stdout || result;
        
        let videoData;
        try {
            const jsonMatch = output.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                videoData = JSON.parse(jsonMatch[0]);
            }
        } catch (e) {
            throw new Error('Failed to parse video data');
        }

        return {
            success: true,
            data: videoData
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
});

// Search YouTube
ipcMain.handle('search-youtube', async (event, query) => {
    try {
        const args = [
            '--dump-json',
            '--no-download',
            '--flat-playlist',
            '--playlist-end', '20',
            `ytsearch:${query}`
        ];

        const result = await ytDlp.exec(args);
        const lines = result.stdout.split('\n').filter(line => line.trim());
        
        const videos = [];
        for (const line of lines) {
            try {
                const videoData = JSON.parse(line);
                videos.push(videoData);
            } catch (e) {
                // Skip invalid JSON lines
            }
        }

        return {
            success: true,
            data: videos
        };
    } catch (error) {
        return {
            success: false,
            error: error.message
        };
    }
});

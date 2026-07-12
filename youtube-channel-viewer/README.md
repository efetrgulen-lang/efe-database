# YouTube Channel Viewer

A desktop Electron application that fetches and displays YouTube channel data without using the YouTube API. It uses yt-dlp to extract channel information, videos, and statistics directly from YouTube.

## Features

- **No YouTube API Required**: Uses yt-dlp to fetch data directly from YouTube
- **Channel Information**: Display channel name, avatar, subscribers, video count, and description
- **Video Grid**: Show all channel videos with thumbnails, titles, and view counts
- **YouTube-like UI**: Dark theme interface similar to YouTube's design
- **Quick Launch**: Includes a `.bat` file for easy startup on Windows

## Prerequisites

Before running this application, you need to install:

1. **Node.js** (v16 or higher)
   - Download from: https://nodejs.org/

2. **yt-dlp** 
   - Windows: `pip install yt-dlp` or download from https://github.com/yt-dlp/yt-dlp/releases
   - Make sure yt-dlp is in your system PATH

3. **Node.js or Deno** (for yt-dlp JavaScript runtime)
   - Node.js: https://nodejs.org/
   - Deno: https://deno.land/

## Installation

1. Clone or download this repository
2. Open a terminal/command prompt in the project directory
3. Install dependencies:

```bash
npm install
```

## Usage

### Quick Start (Windows)
Double-click `start.bat` to launch the application.

### Manual Start
```bash
npm start
```

### How to Use

1. Enter your channel name (optional)
2. Enter your channel URL or ID:
   - Format: `https://www.youtube.com/@YourChannel`
   - Or: `https://www.youtube.com/channel/UC...`
   - Or just: `@YourChannel`
   - Or just: `UC...` (channel ID)
3. Click "Connect Channel"
4. View your channel information and videos!

## Project Structure

```
youtube-channel-viewer/
├── main.js              # Electron main process
├── index.html           # UI and renderer process
├── package.json         # Dependencies and scripts
├── start.bat           # Quick launch script for Windows
└── README.md           # This file
```

## How It Works

This application uses the same data extraction method as [agent-reach](https://github.com/Panniantong/agent-reach):

1. **yt-dlp**: The core tool that extracts data from YouTube without API keys
2. **Electron**: Provides a desktop application interface
3. **IPC Communication**: Main process handles yt-dlp calls, renderer displays data

The application fetches:
- Channel metadata (name, avatar, description, stats)
- Video list with thumbnails and metadata
- All data is extracted directly from YouTube pages (no API limits)

## Troubleshooting

### "yt-dlp not found"
Make sure yt-dlp is installed and in your system PATH:
```bash
pip install yt-dlp
```

### "JS runtime required"
yt-dlp needs Node.js or Deno for some YouTube operations:
```bash
# Install Node.js from https://nodejs.org/
# Or install Deno from https://deno.land/
```

### Configure yt-dlp for JavaScript runtime:
Create `~/.config/yt-dlp/config` (Linux/Mac) or `%APPDATA%\yt-dlp\config` (Windows) with:
```
--js-runtimes
```

## License

ISC License

## Credits

Data extraction method inspired by [agent-reach](https://github.com/Panniantong/agent-reach)

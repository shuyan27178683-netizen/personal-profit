# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Braindance Portfolio is a personal portfolio website with an artistic interactive experience inspired by Cyberpunk 2077's "Braindance" editing mode. It features a three-stage flow: Profile → Protocol → Main Interface, with 6 scenes containing interactive memory manipulation systems.

The project uses a single HTML file architecture with inline CSS and JavaScript.

## Common Commands

```bash
# Start development server (Vite)
npm run dev

# Build for production (copies files to dist/)
npm run build

# Preview production build
npm run preview
```

## Architecture

### Three-Stage Flow

1. **Stage 1 (Profile)** - `STATE.PROFILE`
   - Displays artist portrait and bio
   - Press any key to proceed to Stage 2
   - ESC from any stage returns here and resets all state

2. **Stage 2 (Protocol)** - `STATE.PROTOCOL`
   - Shows control instructions
   - Press any key to proceed to Stage 3

3. **Stage 3 (Main)** - `STATE.MAIN`
   - 6 scenes with interactive memory systems
   - Progress bar at top for navigation
   - Each scene has different memory counts and layouts

### Scene Structure (Stage 3)

| Scene | Memories | Layout | Special |
|-------|----------|--------|---------|
| 1 | 5 | Scattered | Full connectivity |
| 2 | 4 | Scattered | Scene-specific modals |
| 3 | 3 | Triangle | Scene-specific modals |
| 4 | 2 | Horizontal | Scene-specific modals |
| 5 | 2 | Horizontal | Scene-specific modals |
| 6 | 0 | Centered | Text quote only (Borges) |

### State Management

Each scene has independent state:

```javascript
const sceneXState = {
    activeMemory: null,  // Currently selected memory ID
    memories: {
        1: { x: 0, y: 0, zoom: 1, locked: false },
        // ... per-memory state
    }
};
```

### Controls (Stages with Memories)

| Key | Function |
|-----|----------|
| F1-F5 | Select memory (varies by scene count) |
| WASD | Move selected memory |
| Scroll | Zoom selected memory |
| Enter | Lock/unlock memory position |
| ESC | Return to Stage 1, reset all |

### Memory System Features

- **Visual Feedback**: Selected memories glow with white drop-shadow
- **Line Connections**: SVG lines connect all memories in a scene
- **State Persistence**: Scene state is preserved when switching scenes
- **Modal System**: Clicking memories or lines opens bilingual content modals
- **Image Zoom**: Click images in modals to zoom to 30% screen size

### Bilingual Support

All UI text supports Chinese/English switching via `TRANSLATIONS` object:
- Chinese font: 青柳隶书 (Aoyagi Reisho) from chinese-font.netlify.app
- English font: Marcellus from Google Fonts

## File Structure

```
braindance-portfolio/
├── index.html              # Main entry (copied from step1-intro.html)
├── step1-intro.html        # Source file with all HTML/CSS/JS
├── vercel.json             # Vercel deployment config
├── package.json            # Vite dev dependency
├── js/
│   ├── config.js           # Scene configuration (6 scenes data)
│   ├── main.js             # Entry point, initializes intro
│   ├── intro.js            # Stage 1-2 logic
│   ├── scenes.js           # Scene switching logic
│   ├── timeline.js         # Progress bar
│   └── interactions.js     # Modal and interaction handlers
├── css/
│   └── main.css            # Base styles
├── 引导页/                  # Stage 1 assets
│   ├── 1.png              # Portrait image
│   └── 2.png              # Background image
├── 场景页/                  # Scene images (Stage 3)
│   ├── 1/                 # Scene 1: 5 images
│   ├── 2/                 # Scene 2: 4 images
│   ├── 3/                 # Scene 3: 3 images
│   ├── 4/                 # Scene 4: 2 images
│   ├── 5/                 # Scene 5: 2 images
│   └── 替换背景页/         # Stage 3 background
└── 交互页/                  # Modal content images
    ├── 2/                 # Scene 2 modal images
    ├── 3/                 # Scene 3 modal images
    ├── 4/                 # Scene 4 modal images
    └── 5/                 # Scene 5 modal images
```

## Development Notes

- **Single File Architecture**: Most code is in `step1-intro.html` (inline CSS/JS)
- **Build Process**: The build script copies HTML and asset folders to `dist/`
- **Chinese Filenames**: Directory names use Chinese characters (引导页, 场景页, 交互页)
- **Case Sensitivity**: Some image extensions are `.JPG` (uppercase) - e.g., `场景页/4/2.JPG`
- **Escape Key Behavior**: Returns to Stage 1 and calls `resetViewportSceneX()` for all scenes
- **Memory Re-selection**: Pressing F-key for an already-locked memory unlocks it for re-editing

## Content Files Reference

Modal content text is documented in:
- `交互页/2.弹窗内容.txt` - Scene 2 modal content
- `交互页/3.弹窗内容.txt` - Scene 3 modal content
- `交互页/4.弹窗内容.txt` - Scene 4 modal content
- `交互页/5.弹窗内容.txt` - Scene 5 modal content

## Deployment

Deployed on Vercel as static site. Before deploying:
```bash
cp step1-intro.html index.html
npm run build
```

See `DEPLOY_CHECKLIST.md` for full deployment checklist.

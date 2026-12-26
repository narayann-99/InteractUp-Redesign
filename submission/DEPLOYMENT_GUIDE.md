# Deployment Guide (Live Website & Source Code)

The production app lives in `D:\InteractUp-Redesign\web` and builds cleanly to static files (`dist/`).

## Option 1: Vercel (Fastest - Recommended)

1. Push `D:\InteractUp-Redesign` to a new GitHub repository (or upload `web/`):
   ```powershell
   cd D:\InteractUp-Redesign
   git init
   git add .
   git commit -m "Initial InteractUp Round 1 redesign"
   git branch -M main
   git remote add origin https://github.com/<your-username>/interactup-reimagined.git
   git push -u origin main
   ```
2. Visit https://vercel.com/new, import your GitHub repository.
3. Set **Root Directory** to `web`.
4. Build Command: `npm run build` | Output Directory: `dist`.
5. Click **Deploy**. Copy the live URL (e.g., `https://interactup-reimagined.vercel.app`).

## Option 2: Netlify Drop (Zero CLI)

1. Build locally:
   ```powershell
   cd D:\InteractUp-Redesign\web
   npm run build
   ```
2. Drag and drop the generated `D:\InteractUp-Redesign\web\dist` folder onto https://app.netlify.com/drop.
3. Copy your live HTTPS URL and paste it into `InteractUp_Round1_Submission.docx`.

## Google Drive Submission Checklist

1. Create a folder named `InteractUp_Round1_<YourName>`.
2. Upload:
   - Your recorded **Walkthrough Video (`.mp4`)**
   - `InteractUp_Round1_Submission.docx` (update the Live URL, GitHub URL, Drive URL, and Team Details placeholders highlighted inside)
   - `InteractUp_Tools_and_AI_Disclosure.docx`
   - Optional: zipped `web/` source (excluding `node_modules`) and the `screenshots/` folder
3. Set Drive sharing to **Anyone with the link can view**.
4. Join the hackathon WhatsApp group listed in the brief:
   https://chat.whatsapp.com/LVXuFXetdjK0S8jAUXOZgh


# Quick Start Guide

Get Trail Coach running in 5 minutes!

## Local Development (3 steps)

### 1. Install Dependencies
```bash
npm install
```

### 2. Add Google Maps API Key
```bash
# Copy the example env file
cp .env.example .env

# Edit .env and add your Google Maps API key
# VITE_GOOGLE_MAPS_API_KEY=your_actual_key_here
```

Get a key from: https://console.cloud.google.com/google/maps-apis

**Required APIs:**
- Maps JavaScript API
- Directions API
- Geocoding API

### 3. Start Development Server
```bash
npm run dev
```

Open http://localhost:5173 in Chrome and enable device mode (F12 → Device Toolbar).

---

## GitHub Pages Deployment (4 steps)

### 1. Update Base Path
Edit `vite.config.ts`:
```typescript
base: '/your-repo-name/', // Change this to your GitHub repo name
```

### 2. Add GitHub Secret
1. Go to your repo **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Name: `VITE_GOOGLE_MAPS_API_KEY`
4. Value: Your Google Maps API key

### 3. Enable GitHub Pages
Go to **Settings** → **Pages** → Source: **GitHub Actions**

### 4. Push to GitHub
```bash
git add .
git commit -m "Deploy Trail Coach"
git push origin main
```

Your app will be live at: `https://yourusername.github.io/your-repo-name/`

---

## Testing the App

### Voice Commands to Try

**Guide Mode:**
```
"Hey Coach, find a nice viewpoint nearby"
"Hey Coach, show me a park near me"
```

**Buddy Mode:**
```
"Hey Coach, I have an idea for a monthly sunrise hiking challenge"
"Hey Coach, remember to add social features"
```

### Fallback Options

If voice doesn't work:
1. Click "Voice not working? Use text input"
2. Type your command or use demo buttons

---

## Project Structure

```
aiCoach/
├── src/
│   ├── components/      # UI components
│   ├── services/        # Business logic
│   ├── data/           # POI data
│   └── types/          # TypeScript types
├── .env                # Your API key (local only, don't commit!)
├── README.md           # Full documentation
└── package.json        # Dependencies
```

---

## Common Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build

# Deployment
npm run deploy          # Manual deploy to gh-pages branch
```

---

## Troubleshooting

### Voice not working?
- Use Chrome or Edge
- Allow microphone permission
- Try the text input fallback

### Map not loading?
- Check your API key in `.env`
- Verify APIs are enabled in Google Cloud Console
- Check browser console for errors

### Build errors?
- Delete `node_modules/` and run `npm install` again
- Check that TypeScript has no errors: `npx tsc --noEmit`

---

## Next Steps

1. ✅ **Customize POI Data** - Edit `src/data/pois.ts` with your locations
2. ✅ **Adjust Colors** - Change theme in `tailwind.config.js`
3. ✅ **Add Buddy Responses** - Customize `src/services/buddyService.ts`
4. ✅ **Test on Mobile** - Try on a real device for best experience

---

## Need More Help?

- 📖 [README.md](README.md) - Complete documentation
- 📋 [SETUP_CHECKLIST.md](SETUP_CHECKLIST.md) - Step-by-step setup
- 🏗️ [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) - Architecture details
- 🚀 [DEPLOYMENT.md](DEPLOYMENT.md) - Deployment guide

---

## Demo Accounts / Keys Not Included

You'll need to provide:
- ✅ Google Maps API key (free tier is generous)
- ❌ No other API keys required!
- ❌ No backend setup needed
- ❌ No database configuration

---

Happy coaching! 🎤🏃‍♂️

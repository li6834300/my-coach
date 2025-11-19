# Trail Coach 🎤🏃‍♂️

A mobile-first voice-activated web app prototype for runners, hikers, and cyclists. Built for the Samsung challenge, Trail Coach helps athletes who don't have their hands free to operate a device.

## Features

### 🗺️ Guide Mode
- **Voice-activated location discovery**: Say "Hey Coach, find a viewpoint nearby"
- **POI recommendations**: Get suggestions for viewpoints, parks, cafes, and landmarks
- **Embedded Google Maps**: View routes with walking directions directly in the app
- **Distance calculation**: See how far each location is from you
- **Multiple options**: Get alternative suggestions if available

### 💡 Buddy Mode
- **Idea capture**: Say "Hey Coach, I have an idea for..."
- **AI-powered brainstorming**: Get structured feedback on your ideas (simulated)
- **Organized notes**: Ideas are automatically formatted with titles, bullets, and tags
- **Idea library**: View all your saved ideas in one place

### 🎙️ Voice Recognition
- **Hands-free operation**: Uses Web Speech API for voice commands
- **Fallback options**: Text input and demo commands if voice isn't available
- **Real-time feedback**: See interim transcripts while speaking

## Tech Stack

- **Framework**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **APIs**:
  - Web Speech API (voice recognition)
  - Geolocation API (location services)
  - Google Maps JavaScript API (maps + directions)
- **Deployment**: GitHub Pages

## Getting Started

### 🎉 Quick Start (No API Key Required!)

Want to try the app immediately? **You can run it without a Google Maps API key!**

The app includes a beautiful **Mock Map** feature that shows route visualizations without needing Google Maps API. Perfect for testing and demos!

```bash
npm install
npm run dev
```

Open http://localhost:5173/aiCoach/ and start testing!

👉 See [NO_API_KEY_DEMO.md](NO_API_KEY_DEMO.md) for the no-API-key demo guide.

---

### Prerequisites

- Node.js 18+ and npm
- *(Optional)* A Google Maps API key for interactive maps:
  - Maps JavaScript API
  - Directions API
  - Geocoding API

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd aiCoach
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

   Open [http://localhost:5173/aiCoach/](http://localhost:5173/aiCoach/) in your browser.

### (Optional) Configure Google Maps API key

For interactive Google Maps instead of the mock visualization:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and add your Google Maps API key:
   ```
   VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
   ```

   Restart the dev server and the app will automatically use real Google Maps!

### Testing on Mobile

For the best experience, test on a mobile device or use Chrome DevTools device mode:

1. Open Chrome DevTools (F12)
2. Click the device toolbar icon (Ctrl+Shift+M)
3. Select a mobile device (e.g., Galaxy S20)
4. Navigate to your local dev server

## Usage

### Voice Commands

**Guide Mode Examples:**
- "Hey Coach, find a nice viewpoint nearby"
- "Hey Coach, show me a park nearby"
- "Hey Coach, find a cafe near me"

**Buddy Mode Examples:**
- "Hey Coach, I have an idea for a monthly sunrise hiking challenge"
- "Hey Coach, remember to add social features for runners"
- "Hey Coach, note down a cycling route planner idea"

### Fallback Options

If voice recognition is unavailable or not working:
1. Click "Voice not working? Use text input"
2. Type your command or use the demo buttons
3. Click "Send" or press Enter

## Building for Production

Build the app for production:

```bash
npm run build
```

The output will be in the `dist` directory.

Preview the production build locally:

```bash
npm run preview
```

## Deploying to GitHub Pages

### Automatic Deployment (Recommended)

The project includes a GitHub Actions workflow that automatically deploys to GitHub Pages when you push to the `main` branch.

**Setup:**

1. **Add your Google Maps API key as a GitHub Secret:**
   - Go to your repository settings
   - Navigate to Secrets and variables → Actions
   - Click "New repository secret"
   - Name: `VITE_GOOGLE_MAPS_API_KEY`
   - Value: Your Google Maps API key

2. **Enable GitHub Pages:**
   - Go to repository Settings → Pages
   - Source: "GitHub Actions"

3. **Push to main branch:**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

4. **Access your deployed app:**
   - Wait for the GitHub Action to complete
   - Visit: `https://yourusername.github.io/aiCoach/`

### Manual Deployment

If you prefer manual deployment:

```bash
npm run deploy
```

This will build the app and push it to the `gh-pages` branch.

## Configuration

### Changing the Base Path

If deploying to a different subpath, update `vite.config.ts`:

```typescript
export default defineConfig({
  base: '/your-subpath/',
  // ...
})
```

### Customizing POI Data

Edit `src/data/pois.ts` to add or modify points of interest:

```typescript
{
  id: 'poi-7',
  name: 'Your Custom Location',
  lat: 50.8500,
  lng: 5.6900,
  type: 'viewpoint',
  description: 'A beautiful spot...',
}
```

### Adjusting Search Radius

In `src/services/poiService.ts`, modify the `MAX_DISTANCE_KM` constant:

```typescript
const MAX_DISTANCE_KM = 5; // Change to your preferred radius
```

## Project Structure

```
aiCoach/
├── src/
│   ├── components/          # React components
│   │   ├── VoiceButton.tsx
│   │   ├── GuidePanel.tsx
│   │   ├── BuddyPanel.tsx
│   │   ├── MapView.tsx
│   │   ├── IdeasList.tsx
│   │   └── StatusBar.tsx
│   ├── services/            # Business logic
│   │   ├── speechService.ts
│   │   ├── intentDetection.ts
│   │   ├── geolocation.ts
│   │   ├── poiService.ts
│   │   └── buddyService.ts
│   ├── data/
│   │   └── pois.ts          # Static POI data
│   ├── types/
│   │   └── index.ts         # TypeScript types
│   ├── App.tsx              # Main app component
│   ├── main.tsx             # Entry point
│   └── index.css            # Tailwind imports
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Actions workflow
├── public/                  # Static assets
├── .env.example             # Environment variables template
├── vite.config.ts           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
└── package.json
```

## Browser Support

- **Voice Recognition**: Chrome, Edge, Safari (iOS 14.5+)
- **Geolocation**: All modern browsers
- **Google Maps**: All modern browsers

## Known Limitations

- Voice recognition requires HTTPS (or localhost)
- Web Speech API may have privacy/permission prompts
- No backend - all processing happens client-side
- Ideas are not persisted (refresh clears them)
- Buddy responses are simulated (no real AI)

## Troubleshooting

### Voice Recognition Not Working

- Ensure you're using HTTPS or localhost
- Check microphone permissions in browser settings
- Try Chrome or Edge (best support)
- Use the text input fallback

### Google Maps Not Loading

- Verify your API key is correct in `.env`
- Check that required APIs are enabled in Google Cloud Console
- Ensure your API key restrictions allow your domain
- Check browser console for specific errors

### Geolocation Not Working

- Allow location permissions when prompted
- If denied, the app will use a mock location in Maastricht
- Check that you're on HTTPS (required for geolocation)

## Development Tips

### Hot Module Replacement

Vite supports HMR. Changes to components will update instantly without page refresh.

### TypeScript Errors

Run type checking:

```bash
npx tsc --noEmit
```

### Linting (Optional)

Add ESLint for code quality:

```bash
npm install -D eslint @typescript-eslint/parser @typescript-eslint/eslint-plugin
```

## Future Enhancements

Potential improvements for a production version:

- [ ] Real backend integration
- [ ] Actual LLM integration for Buddy mode
- [ ] Persistent storage (localStorage or database)
- [ ] User authentication
- [ ] Activity tracking integration
- [ ] Social features (sharing routes/ideas)
- [ ] Offline support (PWA)
- [ ] More voice commands
- [ ] Multi-language support
- [ ] Dark mode

## Contributing

This is a prototype for the Samsung challenge. If you'd like to contribute:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT License - feel free to use this for your own projects!

## Acknowledgments

- Built with React and TypeScript
- Powered by Google Maps API
- Voice recognition via Web Speech API
- Icons from Unicode emojis
- Styled with Tailwind CSS

---

Built with ❤️ for the Samsung Challenge

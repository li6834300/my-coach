# Trail Coach - Project Overview

## What is This?

Trail Coach is a mobile-first, voice-activated web application prototype designed for the Samsung challenge. It's built for athletes (runners, hikers, cyclists) who need hands-free device operation during their activities.

## Key Features

### 🗺️ Guide Mode
Find nearby points of interest using voice commands. The app:
- Recommends locations based on your preferences (viewpoints, parks, cafes)
- Shows your distance from each location
- Displays an embedded Google Map with walking directions
- Offers alternative suggestions

**Demo Command:** "Hey Coach, find a nice viewpoint nearby"

### 💡 Buddy Mode
Capture and organize your ideas while on the move. The app:
- Listens to your spoken ideas
- Structures them into organized notes with titles, bullets, and tags
- Saves them for later review
- Provides brainstorming feedback (simulated AI)

**Demo Command:** "Hey Coach, I have an idea for a monthly sunrise hiking challenge"

### 🎙️ Voice Interface
- Fully hands-free operation via Web Speech API
- Real-time speech-to-text transcription
- Fallback to text input if voice isn't available
- Pre-loaded demo commands for testing

## Architecture Overview

### Frontend Stack
- **React 18**: Component-based UI
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first styling
- **Vite**: Fast build tool and dev server

### APIs (All Client-Side)
- **Web Speech API**: Voice recognition
- **Geolocation API**: User location
- **Google Maps JavaScript API**: Maps and directions

### Project Structure

```
src/
├── components/        # React UI components
├── services/          # Business logic layer
├── data/             # Static data (POIs)
└── types/            # TypeScript definitions
```

### Key Design Decisions

1. **No Backend**: Everything runs in the browser
   - Faster development
   - Lower cost
   - Easier deployment
   - Suitable for prototype/demo

2. **Fake LLM**: Buddy responses are pre-scripted
   - Demonstrates the concept
   - No API costs
   - Fast response time
   - Easy to customize

3. **Static POI Data**: Locations hardcoded in Maastricht
   - Predictable demo behavior
   - No database needed
   - Easy to modify for other cities

4. **Mobile-First**: Designed for touch and small screens
   - Optimized for Galaxy devices
   - Large touch targets
   - Responsive layout
   - Minimal UI

## How It Works

### Voice Command Flow

```
User speaks → Web Speech API → Transcript
                                    ↓
                           Intent Detection
                                    ↓
                        ┌───────────┴───────────┐
                        ↓                       ↓
                   Guide Mode              Buddy Mode
                        ↓                       ↓
                  Get Location          Process Idea
                        ↓                       ↓
                  Find POIs             Format & Save
                        ↓                       ↓
                  Show Map              Show Result
```

### Intent Detection

The app uses keyword matching to determine intent:

**Guide Keywords:**
- nearby, place, route, find, view, viewpoint, show, where, location, park, cafe, spot

**Buddy Keywords:**
- idea, note, remember, write, save, brainstorm, think, plan, challenge

### POI Recommendation Logic

1. Get user location (or use mock location if denied)
2. Calculate distance to all POIs using Haversine formula
3. Filter POIs within 5km radius
4. Prioritize by type based on user's request
5. Return primary recommendation + alternatives

### Map Integration

Uses Google Maps JavaScript API to:
1. Load map centered between user and destination
2. Add markers for start (blue) and end (red)
3. Calculate walking route using DirectionsService
4. Render route polyline with DirectionsRenderer

## Demo POI Locations (Maastricht)

| Name | Type | Coordinates | Description |
|------|------|------------|-------------|
| Mount Saint Peter | Viewpoint | 50.8391, 5.6897 | Hilltop with valley views |
| Jekerdal Valley | Viewpoint | 50.8445, 5.7123 | Scenic valley with trails |
| Stadspark | Park | 50.8478, 5.7045 | Historic city park |
| Frontenpark | Park | 50.8556, 5.6789 | Riverside green space |
| Helpoort Gate | Landmark | 50.8456, 5.6934 | Medieval city gate |
| Markt Square | Cafe | 50.8498, 5.6889 | Central cafe area |

## Technology Choices

### Why React?
- Component reusability
- Strong TypeScript support
- Large ecosystem
- Good mobile performance

### Why Vite?
- Fast hot module replacement
- Modern build tool
- Simple configuration
- Excellent TypeScript support

### Why Tailwind?
- Rapid styling
- Consistent design system
- Small production bundle
- Mobile-friendly utilities

### Why Client-Side Only?
- Faster development cycle
- No server costs
- Easy deployment (GitHub Pages)
- Suitable for prototype

## Limitations & Trade-offs

### Current Limitations

1. **No Persistence**: Ideas are lost on page refresh
2. **Fake AI**: Buddy responses are pre-scripted
3. **Limited POIs**: Only 6 locations in one city
4. **English Only**: No internationalization
5. **Voice API Limits**: Requires modern browser and HTTPS

### Intentional Trade-offs

1. **Mock Location Fallback**: Better demo experience vs. strict accuracy
2. **Simplified Intent Detection**: Fast keyword matching vs. NLP
3. **Static Data**: Predictable demos vs. dynamic content
4. **No Auth**: Simpler setup vs. user accounts

## Future Enhancement Possibilities

### Short-term Improvements
- [ ] Add localStorage for idea persistence
- [ ] More POIs and cities
- [ ] Better error messages
- [ ] Dark mode toggle
- [ ] PWA support (offline capability)

### Long-term Enhancements
- [ ] Real backend integration
- [ ] Actual AI/LLM for Buddy mode
- [ ] User authentication
- [ ] Activity tracking integration
- [ ] Social features (share routes/ideas)
- [ ] Multi-language support
- [ ] Integration with fitness apps

## Testing the App

### Local Testing

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Add Google Maps API key:**
   ```bash
   cp .env.example .env
   # Edit .env and add your key
   ```

3. **Start dev server:**
   ```bash
   npm run dev
   ```

4. **Open in Chrome device mode:**
   - Press F12
   - Click device toolbar (Ctrl+Shift+M)
   - Select "Galaxy S20" or similar
   - Navigate to localhost:5173

### Testing Voice Commands

**Test Guide Mode:**
1. Click the microphone button
2. Say: "Hey Coach, find a nice viewpoint nearby"
3. Should show Mount Saint Peter with map

**Test Buddy Mode:**
1. Click the microphone button
2. Say: "Hey Coach, I have an idea for a monthly sunrise hiking challenge"
3. Should show formatted idea with bullets and tags

**Test Fallbacks:**
1. Click "Voice not working? Use text input"
2. Type or use demo buttons
3. Should work the same as voice

### What to Check

✓ Voice button appears and is clickable
✓ Listening animation works
✓ Transcripts appear in real-time
✓ Guide mode shows POIs and map
✓ Buddy mode saves ideas
✓ Ideas counter updates
✓ Map loads and shows route
✓ Responsive on mobile sizes
✓ Fallback options work

## Performance Metrics

### Bundle Size
- **CSS**: ~15 KB (gzipped: 3.7 KB)
- **JS**: ~168 KB (gzipped: 54 KB)
- **Total**: ~183 KB (gzipped: ~58 KB)

Fast enough for mobile networks and good UX.

### Load Time
- **First Paint**: < 1s on good connection
- **Interactive**: < 2s on good connection

### Runtime Performance
- Voice recognition: Real-time
- Location lookup: ~1-2s
- Map render: ~2-3s
- Idea processing: Instant

## Browser Support

| Feature | Chrome | Edge | Safari | Firefox |
|---------|--------|------|--------|---------|
| Voice Recognition | ✅ | ✅ | ✅ (iOS 14.5+) | ❌ |
| Geolocation | ✅ | ✅ | ✅ | ✅ |
| Google Maps | ✅ | ✅ | ✅ | ✅ |
| UI/UX | ✅ | ✅ | ✅ | ✅ |

**Recommendation:** Use Chrome or Edge for best experience.

## Security Considerations

### API Key Protection
- Never commit `.env` files
- Use GitHub Secrets for deployment
- Restrict API keys by HTTP referrer
- Enable only required APIs

### Browser Permissions
- Microphone: Requested on first use
- Location: Requested on first use
- Both have fallback options

### No Sensitive Data
- No user authentication
- No personal data storage
- No payment processing
- No server-side logic

## Customization Guide

### Change POI Data

Edit `src/data/pois.ts`:

```typescript
export const POIS: POI[] = [
  {
    id: 'poi-7',
    name: 'Your Location',
    lat: 50.8500,
    lng: 5.6900,
    type: 'viewpoint',
    description: 'Beautiful spot...',
  },
  // ... more POIs
];
```

### Change Mock Location

Edit `src/data/pois.ts`:

```typescript
export const MOCK_USER_LOCATION = {
  lat: 50.8514,  // Your coordinates
  lng: 5.6909,
};
```

### Customize Buddy Responses

Edit `src/services/buddyService.ts`:

```typescript
if (normalized.includes('your-keyword')) {
  return {
    id: generateId(),
    title: 'Your Custom Title',
    bullets: ['Point 1', 'Point 2'],
    tags: ['your-tag'],
    createdAt: new Date().toISOString(),
  };
}
```

### Change UI Colors

Edit `tailwind.config.js`:

```javascript
colors: {
  'coach-primary': '#3B82F6',    // Blue
  'coach-secondary': '#10B981',  // Green
  'coach-accent': '#F59E0B',     // Orange
}
```

## Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for detailed deployment instructions.

**Quick Deploy:**

```bash
# 1. Update vite.config.ts with your repo name
# 2. Add VITE_GOOGLE_MAPS_API_KEY to GitHub Secrets
# 3. Push to main branch
git push origin main
```

Your app will be live at: `https://yourusername.github.io/repo-name/`

## Support & Troubleshooting

See [README.md](README.md#troubleshooting) for common issues and solutions.

## Credits

Built with:
- React + TypeScript
- Vite
- Tailwind CSS
- Google Maps API
- Web Speech API
- Lots of ☕

---

**Built for the Samsung Challenge**

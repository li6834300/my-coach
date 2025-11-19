# Setup Checklist

Use this checklist to get Trail Coach running locally and deployed to GitHub Pages.

## ✅ Local Development Setup

### 1. Prerequisites
- [ ] Node.js 18+ installed (`node --version`)
- [ ] npm installed (`npm --version`)
- [ ] Git installed (`git --version`)
- [ ] Modern browser (Chrome recommended)

### 2. Clone & Install
- [ ] Clone/download the repository
- [ ] Navigate to project directory: `cd aiCoach`
- [ ] Run `npm install`
- [ ] Wait for dependencies to install (~30 seconds)

### 3. Google Maps API Setup
- [ ] Go to [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Create a new project or select existing one
- [ ] Enable these APIs:
  - [ ] Maps JavaScript API
  - [ ] Directions API
  - [ ] Geocoding API
- [ ] Create API key (Credentials → Create Credentials → API Key)
- [ ] Copy API key

### 4. Configure Environment
- [ ] Run `cp .env.example .env`
- [ ] Edit `.env` file
- [ ] Replace `your_google_maps_api_key_here` with your actual key
- [ ] Save and close

### 5. Test Locally
- [ ] Run `npm run dev`
- [ ] Open browser to `http://localhost:5173`
- [ ] Open Chrome DevTools (F12)
- [ ] Enable device toolbar (Ctrl+Shift+M / Cmd+Shift+M)
- [ ] Select "Galaxy S20" or similar device
- [ ] Verify app loads without errors

### 6. Test Features
- [ ] Click microphone button
- [ ] Allow microphone permission
- [ ] Say: "Hey Coach, find a nice viewpoint nearby"
- [ ] Verify Guide result shows with map
- [ ] Say: "Hey Coach, I have an idea for a hiking challenge"
- [ ] Verify Buddy result shows with structured idea
- [ ] Click ideas counter (top right)
- [ ] Verify ideas list opens
- [ ] Test fallback text input option

### 7. Build Test
- [ ] Stop dev server (Ctrl+C)
- [ ] Run `npm run build`
- [ ] Verify build completes without errors
- [ ] Run `npm run preview`
- [ ] Test app at `http://localhost:4173`
- [ ] Verify everything still works

## ✅ GitHub Pages Deployment

### 1. Repository Setup
- [ ] Create new GitHub repository
- [ ] Name it (e.g., "trail-coach")
- [ ] Make it public (required for free GitHub Pages)
- [ ] Don't initialize with README

### 2. Update Configuration
- [ ] Open `vite.config.ts`
- [ ] Change `base: '/aiCoach/'` to `base: '/your-repo-name/'`
- [ ] Save file

### 3. Push Code
- [ ] Run `git init` (if not already a git repo)
- [ ] Run `git add .`
- [ ] Run `git commit -m "Initial commit"`
- [ ] Run `git remote add origin https://github.com/yourusername/your-repo-name.git`
- [ ] Run `git branch -M main`
- [ ] Run `git push -u origin main`

### 4. Configure GitHub Secrets
- [ ] Go to repository on GitHub
- [ ] Click **Settings** tab
- [ ] Click **Secrets and variables** → **Actions**
- [ ] Click **New repository secret**
- [ ] Name: `VITE_GOOGLE_MAPS_API_KEY`
- [ ] Value: Your Google Maps API key
- [ ] Click **Add secret**

### 5. Enable GitHub Pages
- [ ] Go to **Settings** → **Pages**
- [ ] Under **Source**, select **GitHub Actions**
- [ ] Click **Save**

### 6. Deploy
- [ ] Go to **Actions** tab
- [ ] You should see "Deploy to GitHub Pages" workflow running
- [ ] Wait for it to complete (green checkmark, ~2 minutes)
- [ ] Click on the workflow run for details

### 7. Verify Deployment
- [ ] Navigate to `https://yourusername.github.io/your-repo-name/`
- [ ] Verify app loads
- [ ] Test voice commands
- [ ] Test map functionality
- [ ] Check browser console for errors

### 8. Update Google Maps API Restrictions
- [ ] Go to [Google Cloud Console](https://console.cloud.google.com/)
- [ ] Click on your API key
- [ ] Under **Application restrictions**:
  - [ ] Select **HTTP referrers (web sites)**
  - [ ] Add: `https://yourusername.github.io/your-repo-name/*`
  - [ ] Keep: `http://localhost:5173/*` (for development)
- [ ] Under **API restrictions**:
  - [ ] Select **Restrict key**
  - [ ] Check: Maps JavaScript API, Directions API, Geocoding API
- [ ] Click **Save**
- [ ] Wait ~5 minutes for changes to propagate
- [ ] Test your deployed app again

## ✅ Post-Deployment Checklist

### Share Your App
- [ ] Copy your GitHub Pages URL
- [ ] Test in different browsers
- [ ] Test on actual mobile device (if available)
- [ ] Share with friends/testers

### Documentation
- [ ] Update README with your specific deployment URL
- [ ] Add screenshots (optional)
- [ ] Document any custom changes you made

### Monitor
- [ ] Check GitHub Actions for failed deployments
- [ ] Monitor Google Maps API usage in Cloud Console
- [ ] Keep API key restrictions up to date

## 🎯 Success Criteria

You're done when:
- ✅ App runs locally without errors
- ✅ Voice commands work (or fallback works)
- ✅ Map loads with route displayed
- ✅ Ideas can be created and viewed
- ✅ App is live on GitHub Pages
- ✅ Everything works on the deployed version

## 🆘 Troubleshooting

### Build Fails Locally
1. Delete `node_modules` and `package-lock.json`
2. Run `npm install` again
3. Try `npm run build` again

### Voice Not Working
1. Check browser console for errors
2. Verify you're on HTTPS or localhost
3. Check microphone permissions
4. Try the text input fallback

### Map Not Loading
1. Check browser console for Google Maps errors
2. Verify API key is in `.env` (local) or GitHub Secrets (deployed)
3. Confirm APIs are enabled in Google Cloud Console
4. Check API key restrictions

### Deployment Fails
1. Check Actions tab for error logs
2. Verify `VITE_GOOGLE_MAPS_API_KEY` secret exists
3. Check that secret name is exact (no spaces/typos)
4. Verify `vite.config.ts` base path is correct

### 404 on GitHub Pages
1. Verify base path in `vite.config.ts` matches repo name
2. Check that GitHub Pages is enabled (Settings → Pages)
3. Ensure workflow completed successfully
4. Wait a few minutes for DNS propagation

## 📞 Need Help?

Check these resources:
1. [README.md](README.md) - Full documentation
2. [PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md) - Architecture details
3. [DEPLOYMENT.md](DEPLOYMENT.md) - Detailed deployment guide
4. Browser console - Error messages and logs
5. GitHub Actions logs - Build errors
6. Google Cloud Console - API issues

## 🎉 Congratulations!

If you've checked all the boxes, you have a fully functional, deployed Trail Coach app!

Next steps:
- Customize the POIs for your city
- Adjust the UI colors and styling
- Add more Buddy response templates
- Share your app and get feedback

Happy coaching! 🏃‍♂️🎤

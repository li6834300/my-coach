# Deployment Guide

## Quick Setup for GitHub Pages

### 1. Update Repository Name

In [vite.config.ts](vite.config.ts#L6), change the `base` path to match your repository name:

```typescript
export default defineConfig({
  base: '/your-repo-name/',  // Change this!
  // ...
})
```

### 2. Add Google Maps API Key to GitHub Secrets

1. Go to your repository on GitHub
2. Click **Settings** → **Secrets and variables** → **Actions**
3. Click **New repository secret**
4. Name: `VITE_GOOGLE_MAPS_API_KEY`
5. Value: Your Google Maps API key
6. Click **Add secret**

### 3. Enable GitHub Pages

1. Go to **Settings** → **Pages**
2. Under **Source**, select **GitHub Actions**
3. Save

### 4. Push to Main Branch

```bash
git add .
git commit -m "Deploy Trail Coach"
git push origin main
```

### 5. Wait for Deployment

- Go to the **Actions** tab
- Wait for the "Deploy to GitHub Pages" workflow to complete (usually 1-2 minutes)
- Your app will be available at: `https://yourusername.github.io/your-repo-name/`

## Manual Deployment (Alternative)

If you prefer to deploy manually:

1. **Install gh-pages**:
   ```bash
   npm install -D gh-pages
   ```

2. **Build and deploy**:
   ```bash
   npm run deploy
   ```

3. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Source: Deploy from a branch
   - Branch: gh-pages, / (root)

## Google Maps API Setup

### Creating an API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the following APIs:
   - Maps JavaScript API
   - Directions API
   - Geocoding API
4. Go to **Credentials** → **Create Credentials** → **API Key**
5. Copy your API key

### Restricting the API Key (Important for Security!)

1. Click on your API key in the Credentials page
2. Under **Application restrictions**:
   - Select **HTTP referrers (web sites)**
   - Add your domain:
     - `https://yourusername.github.io/your-repo-name/*`
     - `http://localhost:5173/*` (for local development)
3. Under **API restrictions**:
   - Select **Restrict key**
   - Choose the three APIs mentioned above
4. Save

### Testing Locally with API Key

Create a `.env` file (don't commit this!):

```bash
cp .env.example .env
```

Edit `.env` and add your key:

```
VITE_GOOGLE_MAPS_API_KEY=your_actual_api_key_here
```

## Troubleshooting

### Build fails on GitHub Actions

- Check that your Google Maps API key is correctly added as a secret
- Verify the secret name is exactly `VITE_GOOGLE_MAPS_API_KEY`
- Check the Actions logs for specific errors

### App loads but map doesn't work

- Verify your API key is enabled and has the correct APIs
- Check browser console for specific Google Maps errors
- Ensure HTTP referrer restrictions include your GitHub Pages URL

### 404 errors on deployed site

- Double-check the `base` path in `vite.config.ts` matches your repo name
- Ensure it starts and ends with a slash: `/repo-name/`

### Speech recognition not working

- Speech API only works on HTTPS or localhost
- GitHub Pages serves over HTTPS by default ✓
- Check browser permissions for microphone access

## Custom Domain (Optional)

To use a custom domain:

1. Add a `CNAME` file to the `public/` directory with your domain
2. Configure your domain's DNS settings (check GitHub's documentation)
3. Update HTTP referrer restrictions in Google Maps API key settings

## Performance Tips

- The app is already optimized with Vite's production build
- Consider enabling caching headers if using a CDN
- Lazy load components if the bundle grows larger

## Security Notes

- Never commit `.env` files with real API keys
- Always restrict your Google Maps API key
- Use GitHub Secrets for CI/CD deployments
- Consider adding rate limiting if the app gets heavy traffic

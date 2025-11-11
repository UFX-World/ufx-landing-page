# Netlify Deploy Checklist

## Before Deploying

- [ ] Local build works: `npm run build` completes without errors
- [ ] Local preview works: `npm run preview` shows the site correctly
- [ ] All components render without console errors
- [ ] Dark mode toggle works
- [ ] Navigation scrolls work
- [ ] Forms are functional
- [ ] All images/icons display correctly

## Deployment Steps

### Step 1: Push Code to GitHub
```bash
cd /Users/fyunusa/Documents/ufx-landing
git add -A
git commit -m "Your commit message"
git push origin main
```

### Step 2: Connect to Netlify
1. Go to https://app.netlify.com
2. Click "Add new site"
3. Choose "Import an existing project"
4. Select GitHub repository: `UFX-World/ufx-landing-page`
5. Choose branch: `main`

### Step 3: Configure Build Settings
- **Base directory**: (leave empty)
- **Build command**: `npm run build`
- **Publish directory**: `dist`

Netlify should auto-detect these from `netlify.toml`, but verify they're correct.

### Step 4: Deploy
- Click "Deploy site"
- Wait for build to complete (usually 1-2 minutes)

## Troubleshooting Blank Page

### Check 1: Verify Build Log
1. Go to Netlify dashboard
2. Click "Deploys"
3. Click the latest deployment
4. Scroll through "Build log"
5. Look for:
   - ✅ `npm install` completed successfully
   - ✅ `npm run build` completed successfully
   - ❌ Any red errors or warnings

### Check 2: Verify Deployment
1. Click "Deploy settings" in the build log
2. Confirm:
   - ✅ "Base directory" is empty
   - ✅ "Build command" is `npm run build`
   - ✅ "Publish directory" is `dist`

### Check 3: Test Locally First
```bash
npm run build
npm run preview
# Visit http://localhost:4173
```

### Check 4: Clear Cache & Redeploy
1. Go to Netlify dashboard
2. Click "Deploys"
3. Click "Trigger deploy" dropdown
4. Select "Clear cache and trigger rebuild"
5. Wait for deployment

### Check 5: Browser DevTools
1. Open deployed site
2. Press F12
3. Check "Console" tab for errors
4. Check "Network" tab:
   - Assets (CSS, JS) should show **200** status
   - HTML should show **200** status

### Check 6: Try Different Browser
- Try Chrome, Firefox, Safari
- Try Incognito/Private window
- Try `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows) hard refresh

## If Still Blank

### Option A: Check netlify.toml
Make sure the file exists and is correct:
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Option B: Reinstall Dependencies
Sometimes npm packages need to be fresh:
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Option C: Check for Build Errors
```bash
npm run build -- --debug
```

### Option D: Contact Netlify Support
- Go to Netlify dashboard
- Click "Support" or open a chat
- Provide your deploy ID and logs

## Success Indicators

- ✅ Site loads at custom URL (or netlify domain)
- ✅ No console errors in DevTools
- ✅ All pages load
- ✅ Navigation works
- ✅ Dark mode toggle works
- ✅ Forms submit (even if just locally)
- ✅ Images/icons load
- ✅ Animations play smoothly
- ✅ Responsive design works on mobile

## Common Error Messages & Fixes

| Error | Solution |
|-------|----------|
| `Module not found` | Check imports in components, run `npm install` |
| `npm ERR! code ERESOLVE` | Add `--legacy-peer-deps` flag in build command |
| `Cannot GET /` | Missing SPA redirects in `netlify.toml` |
| `Assets return 404` | Check publish directory is `dist` |
| `CSS not loading` | Clear browser cache (Cmd+Shift+R) |
| `Port already in use` | Netlify using wrong port in vite config |

---

**Your project is ready to deploy! Follow these steps and your site will be live.** 🚀

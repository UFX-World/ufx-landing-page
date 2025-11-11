# Netlify Deployment Troubleshooting Guide

## ✅ Build Status
The local build works correctly:
```
✓ 1257 modules transformed.
dist/index.html                   0.64 kB
dist/assets/index-CPZullJy.css   22.48 kB
dist/assets/index-BMVbqLQk.js   164.34 kB
✓ built in 1.49s
```

## 🔍 Blank Page Causes & Solutions

### 1. **Missing netlify.toml Configuration** ✅ FIXED
Created `netlify.toml` with:
- Correct build command: `npm run build`
- Correct publish directory: `dist`
- SPA redirect rules for React Router
- Node.js 18 environment

### 2. **Check Netlify Deploy Logs**
Go to: `https://app.netlify.com/sites/YOUR-SITE-NAME`
1. Click "Deploys" tab
2. Click the latest deploy
3. Check **Build log** for errors
4. Common errors:
   - `npm ERR!` - dependency issues
   - `Module not found` - missing imports
   - `Port 3000 already in use` - build server conflict

### 3. **Verify Build Output**
Check that the `dist` folder contains:
```
dist/
├── index.html          (Must exist)
├── assets/
│   ├── index-HASH.css  (CSS bundle)
│   └── index-HASH.js   (JS bundle)
```

### 4. **Common Issues & Fixes**

#### Issue: No `dist` folder deployed
**Solution:**
- Ensure `publish = "dist"` in `netlify.toml`
- Check Netlify build settings (Site settings → Build & deploy)
- Base directory should be empty (unless monorepo)

#### Issue: 404 on refresh
**Solution:**
- Already configured in `netlify.toml` with:
  ```
  [[redirects]]
    from = "/*"
    to = "/index.html"
    status = 200
  ```

#### Issue: Assets not loading (CSS/JS blank)
**Solution:**
- Check browser DevTools Network tab
- Verify asset paths use `/` (absolute paths)
- Check `dist/index.html` has correct asset references
- Netlify may need cache clear: Site settings → Deploys → Clear cache and trigger rebuild

#### Issue: Environment variables missing
**Solution:**
- Add to `netlify.toml` `[build.environment]` section
- Or add in Netlify UI: Site settings → Build & deploy → Environment

### 5. **Step-by-Step Deployment Fix**

1. **Push latest code with netlify.toml:**
```bash
git add netlify.toml
git commit -m "Add Netlify configuration"
git push origin main
```

2. **Trigger Netlify rebuild:**
   - Go to Netlify dashboard
   - Click "Deploys"
   - Click "Trigger deploy" → "Deploy site"

3. **Check build logs:**
   - Wait for build to complete
   - Review build log for errors

4. **Clear Netlify cache if needed:**
   - Site settings → Deploys → "Clear cache and trigger rebuild"

5. **Test live site:**
   - Open deployed URL
   - Check all pages load
   - Open DevTools Console (F12) for JavaScript errors
   - Check Network tab for 404s on assets

### 6. **Local Testing Before Deploy**

Test the production build locally:
```bash
npm run build
npm run preview
```

Visit `http://localhost:4173` to verify it works exactly as deployed.

### 7. **Verify Build Script**

Ensure `package.json` has correct build command:
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  }
}
```

### 8. **Browser Console Debugging**

1. Open deployed site
2. Press F12 to open DevTools
3. Check Console tab for errors
4. Common issues:
   - `Uncaught TypeError: Cannot read property`
   - `Module not found`
   - CORS errors

### 9. **Network Issues Checklist**

- ✅ Assets load (Network tab shows 200 status)
- ✅ No CORS errors in Console
- ✅ JavaScript enabled in browser
- ✅ No browser extensions blocking content

### 10. **If Still Blank After All Checks**

Try:
1. Hard refresh: `Cmd+Shift+R` (Mac) or `Ctrl+Shift+R` (Windows)
2. Incognito/Private browser window (bypasses cache)
3. Different browser (Chrome, Firefox, Safari)
4. Check Netlify deploy status badge

---

## 📋 Files Configured for Netlify

✅ `netlify.toml` - Deployment configuration
✅ `package.json` - Build scripts and dependencies
✅ `vite.config.js` - Vite React setup
✅ `tailwind.config.js` - TailwindCSS configuration
✅ `index.html` - Entry point with root div

All files are correctly configured. The issue is likely a **deployment configuration** or **build cache** problem on Netlify's side.

---

## 🚀 Quick Redeploy

```bash
# From project root
cd /Users/fyunusa/Documents/ufx-landing

# Ensure latest files
git add -A
git commit -m "Fix: Netlify deployment configuration"
git push origin main

# Then on Netlify:
# 1. Go to Deploys tab
# 2. Click "Clear cache and trigger rebuild"
# 3. Wait for build to complete
```

This should resolve the blank page issue!

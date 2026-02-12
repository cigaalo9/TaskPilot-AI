# 🚀 Deployment Guide - TaskPilot AI

This guide covers deploying your TaskPilot AI application to various platforms.

## Table of Contents
1. [Vercel Deployment](#vercel-deployment)
2. [Netlify Deployment](#netlify-deployment)
3. [Build Process](#build-process)
4. [Environment Variables](#environment-variables)

---

## Vercel Deployment

Vercel is the recommended platform for deploying React + Vite applications.

### Quick Deploy

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Deploy**
```bash
vercel
```

Follow the prompts to link your project.

### GitHub Integration

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Click "Import Project"
4. Select your repository
5. Configure:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
6. Add environment variables (see below)
7. Click "Deploy"

---

## Netlify Deployment

### Quick Deploy

1. **Install Netlify CLI**
```bash
npm install -g netlify-cli
```

2. **Build and Deploy**
```bash
npm run build
netlify deploy --prod
```

### GitHub Integration

1. Push your code to GitHub
2. Visit [netlify.com](https://netlify.com)
3. Click "New site from Git"
4. Select your repository
5. Configure:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. Add environment variables
7. Click "Deploy site"

### Netlify Configuration

Create `netlify.toml` in your project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

## Build Process

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Build

```bash
npm run preview
```

Test your production build locally before deployment.

### Build Output

After building, you'll have:
```
dist/
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── [other-assets]
└── index.html
```

---

## Environment Variables

### For Development
Create `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

### For Production

#### Vercel
1. Go to Project Settings
2. Navigate to "Environment Variables"
3. Add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

#### Netlify
1. Go to Site Settings
2. Navigate to "Build & Deploy" → "Environment"
3. Add the same variables

**Important**: Always use `VITE_` prefix for environment variables in Vite!

---

## Custom Domain

### Vercel
1. Go to Project Settings → Domains
2. Add your custom domain
3. Configure DNS settings as instructed

### Netlify
1. Go to Site Settings → Domain Management
2. Add custom domain
3. Configure DNS or use Netlify DNS

---

## Performance Optimization

### 1. Enable Compression
Both Vercel and Netlify automatically enable gzip/brotli compression.

### 2. CDN
Your static assets are automatically served from a global CDN.

### 3. Code Splitting
Vite automatically handles code splitting. Each route is lazy-loaded.

### 4. Image Optimization
Consider using:
- WebP format for images
- Lazy loading for images
- Properly sized images

---

## Monitoring and Analytics

### Vercel Analytics
```bash
npm install @vercel/analytics
```

Add to `main.jsx`:
```jsx
import { Analytics } from '@vercel/analytics/react';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
    <Analytics />
  </React.StrictMode>,
)
```

### Google Analytics
Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

---

## Troubleshooting

### Routes Not Working (404 on Refresh)

**Vercel**: Automatically handled by default

**Netlify**: Make sure `netlify.toml` redirect rule is present

**Other Platforms**: Configure to redirect all routes to `index.html`

### Environment Variables Not Working

- Ensure variables start with `VITE_`
- Rebuild after adding variables
- Check deployment logs for errors

### Build Fails

1. Check Node.js version (should be 18+)
2. Clear cache: `npm cache clean --force`
3. Delete `node_modules` and reinstall
4. Check build logs for specific errors

---

## Post-Deployment Checklist

- [ ] Test all routes
- [ ] Verify authentication works
- [ ] Test task CRUD operations
- [ ] Check responsive design
- [ ] Test on multiple browsers
- [ ] Verify environment variables
- [ ] Set up custom domain (if needed)
- [ ] Enable HTTPS
- [ ] Test performance with Lighthouse

---

## Continuous Deployment

Both Vercel and Netlify support automatic deployments:

1. Push to main branch → Production deployment
2. Push to other branches → Preview deployment
3. Pull requests → Preview deployments

Configure in your platform's settings.

---

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)

---

Happy deploying! 🚀

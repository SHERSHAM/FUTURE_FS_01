# Deployment Guide - Shersha M Portfolio

This guide will help you deploy your portfolio to production.

## Prerequisites

- Node.js and npm installed
- GitHub account (for GitHub Actions or GitHub Pages)
- Vercel, Netlify, or other hosting account

## Option 1: Deploy to Vercel (Recommended ✅)

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial portfolio commit"

# Create a new repository on GitHub and push
git remote add origin https://github.com/yourusername/shersha-portfolio.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy to Vercel

**Method 1: Using Vercel Dashboard (Easiest)**

1. Go to [vercel.com](https://vercel.com)
2. Sign up or log in with GitHub
3. Click "New Project"
4. Select your GitHub repository
5. Click "Deploy"
6. Your site is live! 🎉

**Method 2: Using CLI**

```bash
npm install -g vercel
vercel
```

## Option 2: Deploy to Netlify

### Step 1: Build the project

```bash
npm run build
```

### Step 2: Deploy to Netlify

**Method 1: Drag & Drop**

1. Go to [netlify.com](https://netlify.com)
2. Drag your `build` folder to the deploy area
3. Your site is live! 🎉

**Method 2: Using CLI**

```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

**Method 3: Connect GitHub**

1. Go to [netlify.com](https://netlify.com)
2. Click "New site from Git"
3. Connect your GitHub account
4. Select your repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `build`
6. Deploy

## Option 3: Deploy to GitHub Pages

### Step 1: Update package.json

```json
{
  "homepage": "https://yourusername.github.io/shersha-portfolio",
  ...
}
```

### Step 2: Install gh-pages package

```bash
npm install --save-dev gh-pages
```

### Step 3: Add deploy scripts to package.json

```json
{
  "scripts": {
    "predeploy": "npm run build",
    "deploy": "gh-pages -d build"
  }
}
```

### Step 4: Deploy

```bash
npm run deploy
```

Your site will be live at: `https://yourusername.github.io/shersha-portfolio`

## Option 4: Traditional Hosting (AWS, GCP, Azure, etc.)

1. Build the project: `npm run build`
2. Upload the `build` folder to your hosting provider
3. Configure your server to serve `index.html` for all routes
4. Your site is live!

## Post-Deployment Checklist

- [ ] Test all links and navigation
- [ ] Verify contact form works (if using EmailJS)
- [ ] Check mobile responsiveness
- [ ] Test all animations
- [ ] Verify SEO meta tags in browser inspector
- [ ] Test on different browsers
- [ ] Check page load performance
- [ ] Set up custom domain (if desired)
- [ ] Enable HTTPS/SSL
- [ ] Set up analytics (Google Analytics, etc.)

## Environment Variables

If you're using environment variables, create a `.env` file:

```
REACT_APP_EMAILJS_SERVICE_ID=your_service_id
REACT_APP_EMAILJS_TEMPLATE_ID=your_template_id
REACT_APP_EMAILJS_PUBLIC_KEY=your_public_key
```

Then update Contact.jsx to use these:

```javascript
emailjs.init(process.env.REACT_APP_EMAILJS_PUBLIC_KEY);
```

## Troubleshooting

### Build fails

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Site shows blank page

- Check browser console for errors
- Verify `homepage` in package.json is correct
- Clear browser cache and rebuild

### Contact form not working

- Verify EmailJS keys are correct
- Check browser console for errors
- Ensure service is configured in EmailJS dashboard

### Animations not smooth

- Check device performance
- Reduce animation complexity if on older devices
- Test in different browsers

## Custom Domain

### For Vercel

1. Go to project settings
2. Go to "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

### For Netlify

1. Go to "Site Settings"
2. Go to "Domain Management"
3. Add your custom domain
4. Follow DNS configuration instructions

## SSL Certificate

Most modern hosting providers (Vercel, Netlify) provide free SSL certificates automatically.

## Performance Tips

1. **Images**: Optimize and compress images
2. **Code**: Use lazy loading for routes
3. **Caching**: Enable browser caching
4. **CDN**: Use a CDN for static files
5. **Minification**: Already done by production build

## Analytics

Add Google Analytics:

```javascript
// In public/index.html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

---

Need help? Check the main [README.md](./README.md) or contact support.

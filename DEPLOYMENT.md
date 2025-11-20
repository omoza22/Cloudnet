# CloudNet Solutions - Deployment Guide

## 🎯 cPanel Deployment (Most Common)

**Quick Start for cPanel:**
1. Run: `npm run build:cpanel` (or double-click `build.bat`)
2. Upload ALL contents of `dist` folder to your cPanel `public_html`
3. Your site is live! (See `CPANEL-DEPLOYMENT.md` for detailed guide)

## Quick Start

### For Windows Users:
1. Double-click `build.bat` to create a production build
2. Upload the contents of the `dist` folder to your web server

### For Command Line:
```bash
npm install
npm run build:prod
```

## Deployment Options

### 1. Static Hosting (Recommended)

**Netlify:**
- Drag and drop the `dist` folder to Netlify
- The `_redirects` file is already included for SPA routing

**Vercel:**
- Connect your repository to Vercel
- The `vercel.json` file is already configured

**GitHub Pages:**
- Push your repository to GitHub
- Go to Settings > Pages
- Set source to GitHub Actions
- Use the build action to deploy

### 2. Traditional Web Server

**Apache (.htaccess needed):**
```apache
RewriteEngine On
RewriteRule ^(?!.*\\.).*$ /index.html [L]
```

**Nginx:**
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### 3. Docker Deployment

```bash
# Build the Docker image
docker build -t cloudnet-solutions .

# Run the container
docker run -p 80:80 cloudnet-solutions
```

## Environment Variables

Create a `.env.production` file:
```
VITE_APP_NAME=CloudNet Solutions
VITE_APP_URL=https://yourdomain.com
VITE_CONTACT_EMAIL=info@cloudnetsolutions.us
VITE_CONTACT_PHONE=+1 (518) 703-7773
```

## SEO Configuration

The website is pre-configured with:
- ✅ Meta tags for social media
- ✅ Structured data ready
- ✅ Sitemap ready structure
- ✅ Robots.txt included
- ✅ Canonical URLs

## Performance Optimization

- ✅ Code splitting enabled
- ✅ Asset optimization
- ✅ Gzip compression (in Docker/Nginx)
- ✅ Image optimization ready
- ✅ Lazy loading implemented

## Security Features

- ✅ Security headers configured
- ✅ XSS protection
- ✅ CSRF protection
- ✅ Content Security Policy

## Troubleshooting

**PowerShell Execution Policy Issue:**
Run as Administrator:
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```

**Node.js/npm Issues:**
- Ensure Node.js 18+ is installed
- Clear npm cache: `npm cache clean --force`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

## Support

For deployment support:
- Email: info@cloudnetsolutions.us
- Phone: +1 (518) 703-7773
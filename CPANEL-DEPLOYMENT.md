# cPanel Deployment Guide for CloudNet Solutions

## 🚀 Quick cPanel Deployment

### Step 1: Build for cPanel
```bash
npm run build:cpanel
```
**OR** double-click `build.bat` for Windows users

### Step 2: Upload to cPanel
1. **Login to your cPanel**
2. **Open File Manager**
3. **Navigate to public_html folder**
4. **Select ALL contents from your `dist` folder**
5. **Upload directly to public_html** (not in a subfolder)

## 📁 Required File Structure in cPanel

Your `public_html` should contain:
```
public_html/
├── index.html
├── .htaccess              # ✅ Automatically included
├── assets/
│   ├── index-[hash].js
│   ├── index-[hash].css
│   └── vendor-[hash].js
├── src/
│   └── assets/
│       ├── cloudnet-logo.png
│       └── hero-bg.jpg
└── vite.svg
```

## ⚙️ What's Configured for cPanel

### ✅ Already Setup:
- **Relative paths** (`base: './'`) - Works with any folder structure
- **SPA Routing** - .htaccess handles React Router
- **Security headers** - XSS protection, frame options
- **Compression** - Gzip for faster loading
- **Caching** - Browser cache for assets
- **Asset optimization** - Minified JS/CSS

### 🔧 cPanel-Specific Features:
- **No absolute paths** - Works in subdirectories
- **Apache-friendly** - .htaccess included
- **Optimized builds** - No source maps for production
- **Chunk splitting** - Faster loading

## 🌐 Domain Configuration

### Main Domain Deployment:
- Upload to: `public_html/`
- Access via: `https://yourdomain.com`

### Subdomain Deployment:
- Upload to: `public_html/subdomain/`
- Access via: `https://subdomain.yourdomain.com`

### Subfolder Deployment:
- Upload to: `public_html/foldername/`
- Access via: `https://yourdomain.com/foldername`

## 🔍 Testing Your Live Site

After deployment, test these URLs:
- ✅ `https://yourdomain.com/` (Homepage)
- ✅ `https://yourdomain.com/contact` (Should NOT be 404)
- ✅ `https://yourdomain.com/about` (Should NOT be 404)
- ✅ `https://yourdomain.com/services` (Should NOT be 404)

## ⚠️ Common cPanel Issues & Solutions

### Issue: "Page Not Found" on routes
**Solution**: Ensure `.htaccess` is uploaded and working
```apache
# Check if .htaccess is in public_html root
# Should contain RewriteEngine On
```

### Issue: Assets not loading (CSS/JS broken)
**Solution**: Build was done correctly with `build:cpanel`
```bash
# Use this command only:
npm run build:cpanel
```

### Issue: Images not showing
**Solution**: Check file paths and case sensitivity
- Linux servers are case-sensitive
- Ensure `cloudnet-logo.png` matches exactly

### Issue: Slow loading
**Solution**: .htaccess compression is enabled (already configured)

### Issue: Site works but styling broken
**Solution**: Clear browser cache or check .htaccess upload

## 🔐 SSL Certificate

Most cPanel hosts provide free SSL. Enable it:
1. **cPanel → SSL/TLS**
2. **Let's Encrypt** (free option)
3. **Force HTTPS redirect**

## 📊 Performance Tips

### ✅ Already Optimized:
- Gzip compression enabled
- Browser caching configured
- Code splitting implemented
- Assets minified

### Additional Optimizations:
- Enable Cloudflare (if available)
- Use cPanel caching features
- Monitor with Google PageSpeed

## 🆘 Support

If you encounter issues:
1. **Check cPanel Error Logs**
2. **Verify .htaccess syntax**
3. **Contact your hosting provider**
4. **Email**: info@cloudnetsolutions.us

## ✅ Final Checklist

- [ ] Built with `npm run build:cpanel`
- [ ] All dist contents uploaded to public_html
- [ ] .htaccess file present in public_html
- [ ] Domain points to your hosting
- [ ] SSL certificate installed
- [ ] All routes tested (no 404 errors)
- [ ] Assets loading correctly
- [ ] Contact form working

## 🎉 Your CloudNet Solutions website is now LIVE!

Visit your domain to see your professional business website in action!
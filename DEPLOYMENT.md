# Deployment Guide - Panda Bouquet HPP Calculator

## Deployment Options

This project can be deployed to various platforms. Below are the recommended options.

## 🌟 Option 1: Vercel (Recommended)

Vercel adalah platform deployment terbaik untuk Vite projects dan menyediakan free tier yang generous.

### Prerequisites
- GitHub account
- Vercel account (free sign up at vercel.com)

### Steps

#### 1. Push to GitHub

```bash
# Initialize git (if not already done)
git init
git add .
git commit -m "Initial commit: Panda Bouquet HPP Calculator"

# Push to GitHub
git remote add origin https://github.com/YOUR_USERNAME/panda-bouquet-hpp-calculator.git
git branch -M main
git push -u origin main
```

#### 2. Connect to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Select "Import Git Repository"
4. Search for your repository
5. Click "Import"

#### 3. Configure Project

Vercel akan auto-detect Vite configuration. Klik "Deploy" untuk melanjutkan.

**Build Settings:**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`

#### 4. Deploy

Klik "Deploy" dan tunggu proses build selesai. URL deployment akan diberikan setelah selesai.

### Environment Variables (Optional)

Jika ingin menambah environment variables:

1. Go to Settings → Environment Variables
2. Add variables sesuai kebutuhan (lihat `.env.example`)
3. Redeploy project

### Continuous Deployment

Setiap kali push ke branch `main`, Vercel akan otomatis rebuild dan deploy.

---

## 🔷 Option 2: Netlify

### Prerequisites
- GitHub account
- Netlify account (free sign up at netlify.com)

### Steps

1. Go to [netlify.com](https://netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Connect GitHub account
4. Select repository
5. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Click "Deploy site"

### Automatic Deploys

Setiap push ke repository akan trigger automatic deployment.

---

## ☁️ Option 3: GitHub Pages

### Steps

1. Add to `package.json`:
```json
{
  "homepage": "https://YOUR_USERNAME.github.io/panda-bouquet-hpp-calculator",
  "scripts": {
    "build": "vite build",
    "deploy": "npm run build && gh-pages -d dist"
  }
}
```

2. Install gh-pages:
```bash
npm install --save-dev gh-pages
```

3. Deploy:
```bash
npm run deploy
```

4. Enable GitHub Pages in repository settings

---

## 🐳 Option 4: Docker + Cloud Run (Google Cloud)

### Dockerfile

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=0 /app/dist ./dist
EXPOSE 3000
CMD ["serve", "-s", "dist", "-l", "3000"]
```

### Build & Deploy

```bash
# Build image
docker build -t panda-bouquet .

# Run locally
docker run -p 3000:3000 panda-bouquet

# Push to Google Cloud Registry
gcloud builds submit --tag gcr.io/PROJECT_ID/panda-bouquet
```

---

## 📦 Option 5: Self-Hosted (VPS/Server)

### Prerequisites
- VPS dengan Node.js installed
- SSH access ke server

### Steps

1. Clone repository di server:
```bash
git clone https://github.com/USERNAME/panda-bouquet-hpp-calculator.git
cd panda-bouquet-hpp-calculator
```

2. Install dependencies:
```bash
npm ci --only=production
```

3. Build project:
```bash
npm run build
```

4. Setup webserver (Nginx example):
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        root /path/to/dist;
        try_files $uri $uri/ /index.html;
    }
}
```

5. Setup SSL (dengan Let's Encrypt):
```bash
sudo certbot certonly --nginx -d yourdomain.com
```

---

## 🔍 Post-Deployment Checklist

- [ ] Test semua fitur di production URL
- [ ] Verify LocalStorage berfungsi
- [ ] Test PDF export functionality
- [ ] Check responsive design di mobile
- [ ] Verify all navigation links bekerja
- [ ] Test form submission dan validation
- [ ] Setup monitoring/analytics (optional)
- [ ] Configure custom domain (optional)

---

## 🚀 Performance Optimization

### Before Deployment

```bash
# Check bundle size
npm run build
# Lihat output di dist folder

# Analyze bundles (optional)
npm install --save-dev webpack-bundle-analyzer
```

### Optimization Tips

1. **Enable Gzip Compression** di server
2. **Setup CDN** untuk static assets
3. **Enable Caching** untuk immutable assets
4. **Minify CSS/JS** (Vite sudah melakukan ini)
5. **Optimize Images** jika ada

---

## 🔄 Updating Your Deployment

### For Vercel
- Simply push to GitHub, Vercel akan auto-update

### For Netlify
- Same as Vercel, auto-deploy on push

### For Self-Hosted
```bash
cd /path/to/project
git pull origin main
npm ci
npm run build
# Restart webserver/service
sudo systemctl restart nginx  # or appropriate service
```

---

## 📊 Monitoring & Debugging

### Check Deployment Logs
- **Vercel**: Dashboard → Deployments → View logs
- **Netlify**: Deploys tab → View deploy log
- **VPS**: Check application logs

### Common Issues & Solutions

#### Build Fails
```bash
# Clear cache and reinstall
rm -rf node_modules dist
npm install
npm run build
```

#### Application Errors in Production
```bash
# Check browser console for errors
# Check network tab for API issues
# Verify LocalStorage permissions
```

#### Performance Issues
- Analyze bundle size
- Check network waterfall
- Enable browser caching
- Consider CDN usage

---

## 📞 Support

Jika terjadi masalah:

1. Check deployment provider's documentation
2. Review build logs
3. Test locally sebelum push
4. Clear cache dan rebuild

---

## ✅ Final Notes

- **Backup**: Selalu backup code di GitHub
- **Monitoring**: Setup error monitoring (Sentry, LogRocket)
- **Updates**: Keep dependencies updated regularly
- **Security**: Enable HTTPS, setup proper headers
- **Testing**: Test thoroughly sebelum production deploy

---

**Happy Deploying! 🚀**

Untuk pertanyaan atau bantuan deployment, hubungi:
- GitHub Issues
- Email support
- Instagram @pandabouquet

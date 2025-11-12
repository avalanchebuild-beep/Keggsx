# 🚀 Deployment Guide

This guide will help you deploy your Web3 DApp to production.

## 📋 Pre-Deployment Checklist

- [ ] Get a WalletConnect Project ID from [cloud.walletconnect.com](https://cloud.walletconnect.com)
- [ ] Update `lib/wagmi.ts` with your Project ID
- [ ] Test the application locally
- [ ] Review security settings
- [ ] Prepare environment variables

## 🌐 Deployment Options

### Option 1: Vercel (Recommended)

Vercel is the easiest way to deploy Next.js applications.

#### Steps:

1. **Install Vercel CLI** (optional):
   ```bash
   npm install -g vercel
   ```

2. **Deploy via CLI**:
   ```bash
   cd web3-app
   vercel
   ```

3. **Or Deploy via GitHub**:
   - Push your code to GitHub
   - Visit [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your repository
   - Configure environment variables
   - Deploy!

#### Environment Variables on Vercel:
```
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id
```

### Option 2: Netlify

1. **Install Netlify CLI**:
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Deploy**:
   ```bash
   netlify deploy --prod
   ```

### Option 3: AWS Amplify

1. Visit [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Connect your Git repository
3. Configure build settings:
   ```yaml
   version: 1
   frontend:
     phases:
       preBuild:
         commands:
           - npm install
       build:
         commands:
           - npm run build
     artifacts:
       baseDirectory: .next
       files:
         - '**/*'
     cache:
       paths:
         - node_modules/**/*
   ```

### Option 4: Docker

1. **Create Dockerfile**:
   ```dockerfile
   FROM node:22-alpine AS base
   
   # Install dependencies
   FROM base AS deps
   WORKDIR /app
   COPY package*.json ./
   RUN npm ci
   
   # Build the app
   FROM base AS builder
   WORKDIR /app
   COPY --from=deps /app/node_modules ./node_modules
   COPY . .
   RUN npm run build
   
   # Production image
   FROM base AS runner
   WORKDIR /app
   ENV NODE_ENV production
   
   RUN addgroup --system --gid 1001 nodejs
   RUN adduser --system --uid 1001 nextjs
   
   COPY --from=builder /app/public ./public
   COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
   COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
   
   USER nextjs
   EXPOSE 3000
   ENV PORT 3000
   
   CMD ["node", "server.js"]
   ```

2. **Build and run**:
   ```bash
   docker build -t web3-dapp .
   docker run -p 3000:3000 web3-dapp
   ```

### Option 5: Self-Hosted (VPS)

1. **Setup Node.js on your server**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Clone and build**:
   ```bash
   git clone your-repo
   cd web3-app
   npm install
   npm run build
   ```

3. **Use PM2 for process management**:
   ```bash
   npm install -g pm2
   pm2 start npm --name "web3-dapp" -- start
   pm2 save
   pm2 startup
   ```

4. **Setup Nginx as reverse proxy**:
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       
       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

## 🔐 Environment Variables

### Required Variables

```bash
# WalletConnect Project ID (Recommended)
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_project_id_here
```

### Optional Variables

```bash
# Alchemy API Key (for better RPC performance)
NEXT_PUBLIC_ALCHEMY_API_KEY=your_alchemy_key

# Infura API Key (alternative to Alchemy)
NEXT_PUBLIC_INFURA_API_KEY=your_infura_key

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
```

## 🔧 Build Configuration

### Next.js Configuration

Update `next.config.ts` if needed:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // For Docker deployments
  reactStrictMode: true,
  swcMinify: true,
  // Add any custom configuration here
};

export default nextConfig;
```

## 🌍 Custom Domain Setup

### Vercel
1. Go to your project settings
2. Click "Domains"
3. Add your custom domain
4. Update DNS records as instructed

### Netlify
1. Go to "Domain settings"
2. Add custom domain
3. Configure DNS

### Cloudflare (for any hosting)
1. Add your domain to Cloudflare
2. Update nameservers
3. Add A or CNAME records
4. Enable SSL/TLS

## 📊 Performance Optimization

### 1. Enable Caching
```typescript
// next.config.ts
const nextConfig = {
  headers: async () => [
    {
      source: '/:all*(svg|jpg|png)',
      headers: [
        {
          key: 'Cache-Control',
          value: 'public, max-age=31536000, immutable',
        },
      ],
    },
  ],
};
```

### 2. Image Optimization
- Use Next.js Image component
- Optimize images before upload
- Use WebP format when possible

### 3. Code Splitting
- Already handled by Next.js
- Use dynamic imports for large components

### 4. CDN Configuration
- Vercel automatically uses CDN
- For other hosts, consider Cloudflare

## 🔒 Security Checklist

- [ ] Use HTTPS (SSL certificate)
- [ ] Set up proper CORS headers
- [ ] Enable security headers
- [ ] Keep dependencies updated
- [ ] Use environment variables for sensitive data
- [ ] Implement rate limiting (if needed)
- [ ] Regular security audits

### Security Headers

Add to `next.config.ts`:

```typescript
const nextConfig = {
  headers: async () => [
    {
      source: '/:path*',
      headers: [
        {
          key: 'X-DNS-Prefetch-Control',
          value: 'on'
        },
        {
          key: 'Strict-Transport-Security',
          value: 'max-age=63072000; includeSubDomains; preload'
        },
        {
          key: 'X-Frame-Options',
          value: 'SAMEORIGIN'
        },
        {
          key: 'X-Content-Type-Options',
          value: 'nosniff'
        },
        {
          key: 'Referrer-Policy',
          value: 'origin-when-cross-origin'
        }
      ]
    }
  ]
};
```

## 📈 Monitoring & Analytics

### 1. Vercel Analytics
```bash
npm install @vercel/analytics
```

```typescript
// app/layout.tsx
import { Analytics } from '@vercel/analytics/react';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
```

### 2. Google Analytics
```typescript
// Add to app/layout.tsx
<Script
  src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
  strategy="afterInteractive"
/>
```

### 3. Error Tracking (Sentry)
```bash
npm install @sentry/nextjs
```

## 🧪 Pre-Production Testing

1. **Test on staging environment**
2. **Verify wallet connections**
3. **Test on multiple networks**
4. **Check mobile responsiveness**
5. **Test transaction flows**
6. **Verify error handling**
7. **Check loading states**
8. **Test with different wallets**

## 🚀 Deployment Commands

### Vercel
```bash
vercel --prod
```

### Netlify
```bash
netlify deploy --prod
```

### Manual Build
```bash
npm run build
npm start
```

## 📱 Mobile App Deployment (Optional)

Convert to mobile app using:
- **Capacitor**: For iOS/Android apps
- **React Native**: For native mobile experience
- **PWA**: Progressive Web App

## 🔄 CI/CD Setup

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '22'
      - run: npm ci
      - run: npm run build
      - run: npm test
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## 📞 Support & Troubleshooting

### Common Issues

**Build fails on deployment:**
- Check Node.js version (should be 18+)
- Verify all dependencies are in package.json
- Check for TypeScript errors

**Wallet connection doesn't work:**
- Verify WalletConnect Project ID is set
- Check HTTPS is enabled
- Ensure proper CORS headers

**Slow performance:**
- Enable CDN
- Optimize images
- Check bundle size

## 🎉 Post-Deployment

1. **Test thoroughly** on production
2. **Monitor performance** and errors
3. **Set up alerts** for downtime
4. **Document** your deployment process
5. **Share** with the community!

## 📚 Additional Resources

- [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
- [Vercel Documentation](https://vercel.com/docs)
- [WalletConnect Cloud](https://cloud.walletconnect.com)
- [Web3 Security Best Practices](https://ethereum.org/en/developers/docs/security/)

---

**Ready to deploy? Let's ship it! 🚀**

For questions or issues, refer to the main [README.md](./README.md) or open an issue.

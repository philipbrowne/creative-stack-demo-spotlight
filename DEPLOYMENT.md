# Deployment Checklist: Demo Artist

## Pre-Deployment

- [ ] Run `npm run build` locally to verify no build errors
- [ ] Run `npm run lint` and fix any issues
- [ ] Test all pages in development mode
- [ ] Verify Sanity Studio connection and content loads
- [ ] Check all images and assets load correctly
- [ ] Test contact form submission (if applicable)
- [ ] Review meta tags and Open Graph images

## Vercel Project Setup

- [ ] Create new project in Vercel dashboard
- [ ] Connect to Git repository
- [ ] Select correct branch for production (usually `main`)
- [ ] Set framework preset to Next.js

## Environment Variables

Configure the following in Vercel project settings:

- [ ] `NEXT_PUBLIC_SANITY_PROJECT_ID` - Sanity project ID
- [ ] `NEXT_PUBLIC_SANITY_DATASET` - Set to `production`
- [ ] `NEXT_PUBLIC_SANITY_API_VERSION` - API version date
- [ ] `NEXT_PUBLIC_SITE_URL` - Production URL
- [ ] `SANITY_API_READ_TOKEN` - Generate in Sanity dashboard (Viewer role)
- [ ] `SANITY_REVALIDATE_SECRET` - Random secret for on-demand revalidation

## Domain Configuration

- [ ] Add custom domain `spotlight.vercel.app` in Vercel project settings
- [ ] Add `www.spotlight.vercel.app` as an alias
- [ ] Configure DNS records with your registrar:
  - [ ] A record: `@` → `76.76.21.21`
  - [ ] CNAME record: `www` → `cname.vercel-dns.com`
- [ ] Verify domain ownership in Vercel
- [ ] Wait for SSL certificate provisioning
- [ ] Test both `spotlight.vercel.app` and `www.spotlight.vercel.app` redirect correctly

## Post-Deployment Verification

- [ ] Visit production URL and verify site loads
- [ ] Check all navigation links work
- [ ] Test responsive design on mobile devices
- [ ] Verify images load from Sanity CDN
- [ ] Test contact form in production
- [ ] Check browser console for errors
- [ ] Run Lighthouse audit for performance baseline

## Sanity Webhook Setup

- [ ] Create webhook in Sanity dashboard
- [ ] Set URL to: `https://<your-domain>/api/revalidate`
- [ ] Add `SANITY_REVALIDATE_SECRET` as secret
- [ ] Select relevant document types to trigger revalidation
- [ ] Test webhook by publishing content update

## Final Steps

- [ ] Set up Vercel Analytics (optional)
- [ ] Configure error monitoring (Sentry, etc.)
- [ ] Document any client-specific configurations
- [ ] Share production URL with Demo Artist
- [ ] Schedule content training session if needed

---

Generated for **Demo Artist** by Creative Stack CLI

# Sales & Stock Manager

A mobile-first sales, stock and udhaar (credit) management web app for small shops and salesmen in Pakistan.

**Live demo:** https://hammad-sales-stock.vercel.app

## Features

- **Dashboard** — Total Sale, Received, Udhaar Aaya, Udhaar Diya, Total Cash, Shops Visited, Daily Activity and PDF report
- **Customers** — search, add customer with phone/route, opening balance (Jama/Udhaar), payment entry, WhatsApp contact
- **Products** — product photos, Box Price, Cotton Rate, stock with In Stock badge, add/edit/remove (admin only)
- **Billing** — multi-item bill, automatic total/paid/udhaar calculation, stock decreases automatically
- **Reports** — Daily Sales Report with items sold, PDF print/download
- **Backup** — PIN-locked encrypted backup file (save to mobile / Google Drive), restore with PIN, automatic daily server backup snapshots
- **Admin security** — product/price/stock changes only after Admin PIN login; data is stored server-side so every phone sees the same data
- **Installable app (PWA)** — install from Chrome (Install banner or ⋮ → Install app), splash screen, full-screen home-screen icon

## Tech

- HTML, CSS, JavaScript (single-page app, no build step)
- Vercel serverless API (`api/store.js`) with Vercel Blob storage
- PWA: `manifest.webmanifest` + service worker (`sw.js`)

## Run locally

Open `index.html` in a browser for the UI. The server API (`api/store.js`) needs a Vercel deployment with a Blob store connected for shared data, admin login and backups.

## Developer

**Hammad Asghar** — Website Developer, Kabirwala, Pakistan
Portfolio: https://hammad-portfolio-sandy.vercel.app
GitHub: https://github.com/hammadasgharai-cpu

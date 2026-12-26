<div align="center">

<img src="banner.svg" alt="Sales & Stock Manager" width="100%"/>

<br/>

[![Live App](https://img.shields.io/badge/Live_App-Open-84cc16?style=for-the-badge&logo=vercel&logoColor=white)](https://hammad-sales-stock.vercel.app)
[![PWA](https://img.shields.io/badge/Installable-PWA-5A0FC8?style=for-the-badge&logo=pwa&logoColor=white)](https://hammad-sales-stock.vercel.app)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#tech-stack)

**Live:** https://hammad-sales-stock.vercel.app

</div>

---

## Overview

A mobile-first web app that replaces the paper register for a salesman or small
shop: daily sales, customer udhaar (credit), product stock, billing and PDF
reports — with data saved on the server, so every phone sees the same numbers.

## Highlights

| 📱 Installable | ☁️ Server Data | 🔐 PIN Backup | 🧾 Real Totals |
|---|---|---|---|
| Chrome se app install, splash screen, full-screen | Har phone par same data, auto daily backup | AES-GCM encrypted file, mobile / Drive save | Bills & payments se auto calculate, fake numbers nahi |

## Features

| Area | What it does |
|---|---|
| **Dashboard** | Total Sale, Received, Udhaar Aaya, Udhaar Diya, Total Cash, Shops Visited, Daily Activity, PDF report |
| **Customers** | Search, add customer with phone/route, opening balance (Jama/Udhaar), payment entry, WhatsApp contact |
| **Products** | Product photos, Box Price, Cotton Rate, live stock with In Stock badge |
| **Billing** | Multi-item bill, automatic total / paid / udhaar calculation, stock decreases automatically |
| **Reports** | Daily Sales Report with items sold, PDF print/download |
| **Backup** | PIN-locked encrypted backup file (save to mobile / Google Drive), restore with PIN, automatic daily server backup snapshots |
| **Admin security** | Product, price and stock changes only after Admin PIN login; totals are calculated from real bills and payments |
| **Installable app** | PWA — install from Chrome, splash screen, full-screen home-screen icon, offline app shell |

## Install on Mobile

1. Open https://hammad-sales-stock.vercel.app in **Chrome**
2. Tap the **Install** banner, or **⋮ → Install app / Add to Home screen**
3. The app icon appears on the home screen and opens full-screen

## Tech Stack

- **Frontend:** HTML, CSS, JavaScript — single-page app, no build step
- **Backend:** Vercel serverless API (`api/store.js`) with Vercel Blob storage
- **PWA:** `manifest.webmanifest` + service worker (`sw.js`)
- **Security:** Admin PIN gate for product/price/stock changes, AES-GCM encrypted backup files

## Project Structure

```text
sales-stock-app/
├── index.html              # Complete app UI + logic
├── api/
│   └── store.js            # Serverless API — data, admin login, backups
├── manifest.webmanifest    # PWA install settings
├── sw.js                   # Service worker (offline app shell)
└── package.json
```

## Run Locally

Open `index.html` in a browser for the UI. The server API (`api/store.js`)
needs a Vercel deployment with a Blob store connected for shared data,
admin login and backups.

## Developer

**Hammad Asghar** — Website Developer, Kabirwala, Khanewal, Pakistan

- Portfolio: https://hammad-portfolio-sandy.vercel.app
- GitHub: https://github.com/hammadasgharai-cpu
- WhatsApp: [0326-7347982](https://wa.me/923267347982)
- Email: hammadthis1@gmail.com

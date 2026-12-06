<div align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./public/brand/logo-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="./public/brand/logo-light.png" />
    <img alt="ParkEase Logo" src="./public/brand/logo-dark.png" width="240" />
  </picture>

  <h1>ParkEase — Smart Parking &amp; 2D Facility Management Platform</h1>
  <p>
    Full-stack multi-role parking reservation, interactive 2D CAD layout designer, live barrier &amp; QR gate operations, and real-time analytics platform built with Apple Liquid Glass UI.
  </p>

  <p>
    <a href="https://parkease7.onrender.com"><img src="https://img.shields.io/badge/Live_App-parkease7.onrender.com-ea580c?style=for-the-badge&logo=render&logoColor=white" alt="Live App" /></a>
    <a href="https://parkease7.onrender.com/mailbox"><img src="https://img.shields.io/badge/In--App_Mailbox-%2Fmailbox-0284c7?style=for-the-badge&logo=gmail&logoColor=white" alt="In-App Mailbox" /></a>
    <a href="https://parkease-api-rkyw.onrender.com/api/v1/health"><img src="https://img.shields.io/badge/API_Health-Online-16a34a?style=for-the-badge&logo=express&logoColor=white" alt="API Health" /></a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
    <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
    <img src="https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Node.js-Express_5-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Express" />
    <img src="https://img.shields.io/badge/MongoDB-Mongoose-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
    <img src="https://img.shields.io/badge/Socket.IO-Real--Time-010101?style=flat-square&logo=socketdotio&logoColor=white" alt="Socket.IO" />
    <img src="https://img.shields.io/badge/Razorpay-Payments-0C2451?style=flat-square&logo=razorpay&logoColor=white" alt="Razorpay" />
  </p>
</div>

---

## Live Deployment

| Service             | URL                                                                                                          | Notes                                          |
| :------------------ | :----------------------------------------------------------------------------------------------------------- | :--------------------------------------------- |
| **Web Application** | [https://parkease7.onrender.com](https://parkease7.onrender.com)                                             | Customer, Owner, Admin &amp; Security portals  |
| **In-App Mailbox**  | [https://parkease7.onrender.com/mailbox](https://parkease7.onrender.com/mailbox)                             | Live Email &amp; Mobile SMS OTP inspector      |
| **Backend API**     | [https://parkease-api-rkyw.onrender.com/api/v1/health](https://parkease-api-rkyw.onrender.com/api/v1/health) | Express 5 + Socket.IO REST &amp; WebSocket API |

> **Note:** `parkease-api` runs on Render's free tier and sleeps after 15 minutes of inactivity (~30s cold-start on the first request).

---

## Key Features

- **Customer Portal**
  - Interactive Leaflet parking search map with real-time bay availability, vehicle-type pricing (`Car`, `SUV`, `Bike`, `EV`), and saved favourites.
  - Visual **2D Slot Picker** fitted to screen with floor switching, live reservation countdowns, Razorpay checkout, and QR gate pass generation.
- **Parking Owner Portal**
  - Multi-step facility submission wizard with interactive map pinning, document/photo uploads, and submission tracking.
  - **2D Layout Review &amp; Approval** workflow (review Admin-published floor plans, request revisions, confirm, and Go Live).
  - Per-vehicle-type hourly rate settings, live vehicle locator, booking &amp; revenue analytics, and security staff management.
- **Admin Command Center**
  - **2D CAD Layout Designer** with drag-and-drop props, **Auto Keeper** automatic slot/aisle arrangement, marquee drag-selection with bulk rotate/delete/arrow-key movement, lane network replication, and layout validation/publishing.
  - Platform insights, user/owner moderation, facility approval workflow, and ParkEase-branded email notifications.
- **Security Staff Portal**
  - QR pass &amp; manual vehicle lookup, walk-in booking intake, incident reporting, and live 2D occupancy viewer.

---

## Local Development

```bash
# 1. Install dependencies (root + server)
npm install
npm --prefix server install

# 2. Configure environment variables
# Copy .env.example -> .env and server/.env.example -> server/.env

# 3. Start frontend, backend, and local Mailpit together
npm run dev
```

## Production Deployment

Configurations are included for **Render** ([render.yaml](./render.yaml)), **Vercel** ([vercel.json](./vercel.json)), and **Docker** ([docker-compose.yml](./docker-compose.yml), [Dockerfile](./Dockerfile), [server/Dockerfile](./server/Dockerfile)).

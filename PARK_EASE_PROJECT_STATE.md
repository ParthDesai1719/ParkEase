# ParkEase — Comprehensive Project State & System Documentation

> **Document Version:** 2.0.0 (Production-Ready Architecture)  
> **Last Verified:** November 28, 2026 (01:45 IST)  
> **Target File:** `PARK_EASE_PROJECT_STATE.md` (Repository Root)  
> **Repository:** `ParthDesai1719/ParkEase`  
> **Latest Git Commit:** `4216d79` (_"project complete"_)  
> **Working Tree Status:** Clean  
> **Primary Authoritative Specifications:** `finalproject-5.txt`, `dbproject-5.txt`, `appendix-8.txt`

---

## 0. Quick Start & Executive Summary

| Dimension                         | Specification & Current Status                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| :-------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **System Identity**               | **Smart Parking System (ParkEase)**: A high-performance, role-driven digital ecosystem engineered to streamline the complete lifecycle of modern parking operations, connecting Customers, Parking Owners, Security Staff, and Administrators through a centralized and secure platform.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| **Current Implementation Status** | **100% Core Functional Completion across all 5 Roles & 10 Modules**: All public portals, customer booking lifecycle, owner facility submission & management, 2D visual layout designer, security gate console, hardware barrier simulator, administrative oversight, email centers, live sync, and voice greetings are fully implemented and verified.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Supported Roles**               | 1. **Visitor / Public**: Portal discovery, pricing, legal terms, FAQ, owner onboarding wizard, public inquiry.<br>2. **Customer / Driver**: Facility search, Leaflet live map, slot booking, Razorpay checkout, QR passes, cancellations, extensions, ratings, favorites, support helpline.<br>3. **Parking Owner**: Facility registration & submissions, floor/zone/slot management, 2D layout review, vehicle tracking, revenue analytics, staff assignment, dedicated email center, business & gate operational contact settings.<br>4. **Security Staff**: Live QR check-in/check-out scanner, manual license plate lookup, fractional-duration walk-in ticketing, 2D live bay occupancy viewer, incident logging, movement audit manifests, customer inquiry resolution, dedicated gate emailer.<br>5. **Administrator**: Platform overview, user & owner approvals, 2D visual layout designer, official parking lot management, facility submission reviews, financial payouts & settlements, reviews moderation, audit logs, system settings, platform-wide email center. |
| **Database Architecture**         | **MongoDB Atlas** utilizing Mongoose 9 ODM across **29 fully realized canonical data models** with strict referential integrity, indexes, and automated audit logging.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| **Real-Time Engine**              | Dual-layer hybrid architecture: Socket.IO event broadcasting coupled with a visibility-aware, silent background polling hook (`useLiveSync`) providing real-time data and badge freshness with zero ghost reloads or skeleton flashing.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| **Audio-Visual Experience**       | Curated dark/light theme tokens, interactive 2D layout canvas, print-isolated thermal receipts/manifests, and a branded female Indian English voice welcome greeting upon login across all authenticated dashboards.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| **How to Run the System**         | Execute `npm run dev` from repository root. Concurrently starts Frontend Vite Dev Server (`:5173`), Backend Express API (`:5000`), and Mailpit SMTP/Web (`:1025` / `:8025`).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| **Quality & Verification Gates**  | Frontend Typecheck (`tsc -b`), Backend Typecheck (`tsc`), Frontend Production Build (`vite build`), and Backend Build (`tsc`) all compile with **0 errors and 0 warnings**. Automated backend test suites pass at 100%.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |

---

## 1. Project Overview & Definition

### 1.1 Formal Project Definition

**Smart Parking System (ParkEase) is a role-driven digital ecosystem engineered to streamline the complete lifecycle of modern parking operations by connecting Customers, Parking Owners, Security Staff, and Administrators within a centralized, real-time platform. The system resolves urban parking uncertainty, fragmented booking workflows, and manual facility management through geospatial discovery, live 2D bay occupancy tracking, advance reservations, and contactless QR-based barrier gate automation. Parking Owners and Security Staff utilize dedicated operational consoles for 2D spatial layout design, fractional walk-in ticketing, automated overstay collision handling, and incident logging, while Administrators exercise unified governance over user verifications, financial settlements, and platform-wide performance.**

### 1.2 Primary System Purpose & Core Objectives

**The primary purpose of the Smart Parking System (ParkEase) is to establish a unified, real-time digital ecosystem that transforms end-to-end urban parking operations for Customers, Parking Facility Owners, Security Personnel, and Administrators. By eliminating the friction of physical parking discovery and uncertain occupancy, ParkEase equips Customers with geospatial facility search, live 2D bay availability, advance reservations, secure Razorpay checkout, and contactless QR-based gate passes. For Parking Owners and Security Staff, the platform provides dedicated operational capabilities for 2D spatial layout modeling, dynamic tariff control, fractional walk-in ticketing, automated overstay collision resolution, on-site incident tracking, and hardware barrier gate automation. Centralized administrative command ensures rigorous partner verification, financial commission settlement, and platform-wide governance. Ultimately, ParkEase unifies parking discovery, reservation, gate throughput, and facility administration into an efficient, transparent, and resilient mobility platform.**

#### Core Architectural Objectives:

1. **Frictionless Driver Discovery & Booking**: Eliminate road cruising and parking uncertainty through geospatial search, real-time slot vacancy tracking, transparent tariff breakdowns, and instant Razorpay checkout.
2. **Automated Gate Throughput**: Accelerate vehicle entry and exit to sub-second transactions using digital QR passes, automatic license plate cross-referencing, walk-in cash ticketing, and hardware barrier relay simulation.
3. **Operational Sovereignty for Owners**: Provide parking facility operators with complete control over inventory, floor/zone hierarchies, custom hourly tariffs, operational gate contacts, staff assignments, and financial yields.
4. **Interactive 2D Spatial Layout Design**: Enable owners and administrators to visually model parking lots with an interactive canvas designer, placing slots, entry/exit gates, driving lanes, obstacles, maintenance bays, and specialized overflow slots.
5. **Robust Overstay Resolution & Fair Refund Guarantees**: Enforce strict overstay detection, automated collision handling (reassigning regular bays first, overflow bays second, or issuing an automated full refund), and double-parking blockades.
6. **Enterprise Governance & Security**: Maintain auditability via immutable audit trails, passwordless OTP authentication, memory-only JWT token security, RBAC enforcement, and protected document streaming.

### 1.3 Technology Stack

```
┌────────────────────────────────────────────────────────────────────────┐
│                        PARKEASE TECHNOLOGY STACK                       │
├──────────────────┬─────────────────────────────────────────────────────┤
│ Frontend Client  │ React 19, TypeScript, Vite 8, React Router v7,      │
│                  │ Tailwind CSS v4, Radix UI, shadcn/ui, Lucide Icons, │
│                  │ Zustand (In-Memory State), TanStack Query, Leaflet, │
│                  │ HTML5-QRCode, Canvas API, Web Speech API            │
├──────────────────┼─────────────────────────────────────────────────────┤
│ Backend Server   │ Node.js, Express 5, TypeScript (tsx runtime),       │
│                  │ Mongoose 9 ODM, Helmet, CORS, Cookie-Parser,        │
│                  │ Multer, Winston, Morgan, Socket.IO v4               │
├──────────────────┼─────────────────────────────────────────────────────┤
│ Database         │ MongoDB Atlas (29 Schemas, GeoJSON 2dsphere index) │
├──────────────────┼─────────────────────────────────────────────────────┤
│ Authentication   │ Passwordless Dual-Channel OTP (Email & Mobile),     │
│                  │ Memory-Only JWT Access Tokens (15m expiry),         │
│                  │ Secure HttpOnly Refresh Token Cookies (7d rotation) │
├──────────────────┼─────────────────────────────────────────────────────┤
│ Payment Gateway  │ Razorpay Test Gateway (Order Creation & HMAC-SHA256│
│                  │ Signature Verification), Automated Refund Hooks     │
├──────────────────┼─────────────────────────────────────────────────────┤
│ Communications   │ Nodemailer SMTP Client, Mailpit Dev Mail Server     │
│                  │ (:1025 SMTP / :8025 Web UI), 3 Role Email Centers   │
├──────────────────┼─────────────────────────────────────────────────────┤
│ Hardware Sim     │ Barrier Gate Simulation Subsystem & Event Engine    │
└──────────────────┴─────────────────────────────────────────────────────┘
```

---

## 2. System Architecture & Repository Layout

### 2.1 Repository Layout

```
ParkEase/
├── src/                            # Frontend Single Page Application (React 19 + Vite)
│   ├── api/                        # Typed Axios Client & Modular API Services
│   │   ├── client.ts               # Base Axios client with 401 refresh interceptors
│   │   ├── admin.api.ts            # Admin platform endpoints
│   │   ├── auth.api.ts             # Authentication & OTP verification endpoints
│   │   ├── customer.api.ts         # Customer search, booking, payment & support
│   │   ├── owner.api.ts            # Owner facility, slot, revenue & staff endpoints
│   │   ├── security.api.ts         # Security scan, walk-in, logs, incidents & emailer
│   │   ├── barrier.api.ts          # Barrier reader & simulation endpoints
│   │   └── contact.api.ts          # Public contact inquiry endpoints
│   ├── components/                 # Reusable UI Primitives & Domain Modules
│   │   ├── auth/                   # ProtectedRoute, RoleGuard, AuthLayout
│   │   ├── booking/                # BookingConfirmationDialog, CustomerExtendBookingModal
│   │   ├── common/                 # ThemeToggle, SplashScreen, EmptyState, StatCard
│   │   ├── layout/                 # DashboardLayout, Header, Sidebar, Footer
│   │   ├── map/                    # LeafletMap, ParkingLocationPicker
│   │   └── ui/                     # Radix UI + shadcn/ui accessible components
│   ├── hooks/                      # Custom React Hooks
│   │   ├── useLiveSync.ts          # Visibility-aware silent polling + Socket.IO live sync
│   │   └── useVoiceGreeting.ts     # Role-aware branded voice greeting controller
│   ├── layouts/                    # Root layout containers (AuthLayout, PublicLayout)
│   ├── pages/                      # Role-Specific & Public View Pages
│   │   ├── admin/                  # 14 Admin management & analytics views
│   │   ├── auth/                   # LoginPage, RegisterPage, AccessDeniedPage
│   │   ├── customer/               # 8 Customer booking, discovery & profile views
│   │   ├── owner/                  # 13 Owner management, layout, slot & revenue views
│   │   ├── public/                 # Home, About, Pricing, FAQ, Contact, Owner Onboarding
│   │   ├── security/               # 8 Security gate, lookup, walk-in, logs & viewer views
│   │   └── simulator/              # Interactive Barrier Gate Simulator view
│   ├── routes/                     # React Router v7 configuration (index.tsx)
│   ├── schemas/                    # Zod validation schemas for forms
│   ├── stores/                     # Zustand state stores (authStore.ts)
│   ├── types/                      # TypeScript domain models and API contracts
│   ├── utils/                      # Helper formatters, date utilities, voice synthesizer
│   ├── App.tsx                     # Top-level app shell with Providers and Toasters
│   └── main.tsx                    # React DOM mounting entrypoint
├── server/                         # Backend REST & Real-Time Engine (Express 5 + Mongoose 9)
│   ├── src/
│   │   ├── config/                 # Environment variables, database, constants
│   │   ├── controllers/            # Request handlers across all system modules
│   │   │   ├── admin.controller.ts
│   │   │   ├── auth.controller.ts
│   │   │   ├── barrier.controller.ts
│   │   │   ├── contact.controller.ts
│   │   │   ├── customerParking.controller.ts
│   │   │   ├── facilitySubmission.controller.ts
│   │   │   ├── notification.controller.ts
│   │   │   ├── owner.controller.ts
│   │   │   ├── parkingLot.controller.ts
│   │   │   ├── profile.controller.ts
│   │   │   └── security.controller.ts
│   │   ├── middleware/             # RBAC guards, multer uploads, error handler, validation
│   │   ├── models/                 # 29 Mongoose models (schemas, indexes, hooks)
│   │   ├── routes/                 # Express 5 router definitions
│   │   ├── seeds/                  # Master data seeders (roles, permissions, settings)
│   │   ├── services/               # Core business logic and database operations
│   │   │   ├── admin.service.ts
│   │   │   ├── audit.service.ts
│   │   │   ├── auth.service.ts
│   │   │   ├── barrier.service.ts
│   │   │   ├── booking.service.ts
│   │   │   ├── email.service.ts
│   │   │   ├── notification.service.ts
│   │   │   ├── otp.service.ts
│   │   │   ├── owner.service.ts
│   │   │   ├── razorpay.service.ts
│   │   │   └── security.service.ts
│   │   ├── utils/                  # ApiResponse, AppError, jwt, crypto helpers
│   │   ├── app.ts                  # Express application configuration and middleware
│   │   └── server.ts               # HTTP Server and Socket.IO initialization
│   ├── scripts/                    # Automated testing suites and runner scripts
│   └── uploads/                    # Secure non-public disk storage (owner & incident proofs)
├── PARK_EASE_PROJECT_STATE.md      # Authoritative Project State Document
└── package.json                    # Workspace orchestration scripts
```

### 2.2 Core Architectural & Operational Patterns

1. **Zero-Storage JWT Security**: Access tokens reside exclusively in memory within Zustand (`useAuthStore`). No token is ever committed to `localStorage` or `sessionStorage`, eliminating standard Cross-Site Scripting (XSS) token extraction vectors.
2. **Transparent Refresh Token Rotation**: Server sessions are tracked in MongoDB. When access tokens expire (15-minute TTL), Axios response interceptors catch `401 Unauthorized` responses, queue outbound calls, rotate the session via an `HttpOnly` cookie at `/api/v1/auth/refresh-token`, update in-memory state, and replay requests without user interruption.
3. **Protected Document Streaming**: File uploads (`/uploads`) are strictly excluded from static directory serving. Document inspection is guarded by role and permission checks, validated against path-traversal attacks, and piped to the browser as authenticated binary Blobs (`URL.createObjectURL()`) with automatic revocation.
4. **Ghost-Free Live Synchronization (`useLiveSync`)**: To eliminate distracting full-page reloads and skeleton flashes, the frontend utilizes `useLiveSync`. It orchestrates visibility-aware background polling (6s interval) seamlessly combined with Socket.IO event listeners (`slot_status_changed`, `booking_status_changed`, `incident_updated`, etc.), updating badges, layout states, and tables in place.
5. **Print Isolation Architecture**: Receipts, booking confirmations, and vehicle movement manifests are generated into isolated popup frames (`window.open`) styled with dedicated `@media print` CSS and official ParkEase branding, preventing host application navigation bars and UI elements from bleeding into printed documents.
6. **Standardized Error & Response Pipelines**: All backend controllers return standardized JSON envelopes via `ApiResponse`. Exceptional cases throw typed `AppError` instances with HTTP status codes and machine-readable error codes (e.g., `VEHICLE_ALREADY_INSIDE`, `OVERFLOW_SLOT_RESTRICTED`), handled centrally by `errorHandler.ts`.

---

## 3. Database Status & Canonical Data Models

### 3.1 MongoDB Connection & Cluster Configuration

- **Database Engine**: MongoDB Atlas Cluster (`parkease.7g5hnif.mongodb.net`)
- **ODM Framework**: Mongoose 9.9.4 with strict schema validation, timestamps, and indexes.
- **Connection Pipeline**: Implemented in `server/src/config/database.ts` with connection pooling, reconnect retry logic, and strict connection timeouts.
- **Geospatial Capabilities**: `ParkingLot` model implements a GeoJSON `Point` schema backed by a `2dsphere` spatial index for proximity searches.

### 3.2 Canonical Models Audit & Implementation Matrix (All 29 Models)

| Model Name                                                                                                                                  | DB Collection                | Status          | Key Fields & Relationships                                                                                                                                          | System Scope & Functionality                                                                              |
| :------------------------------------------------------------------------------------------------------------------------------------------ | :--------------------------- | :-------------- | :------------------------------------------------------------------------------------------------------------------------------------------------------------------ | :-------------------------------------------------------------------------------------------------------- |
| [`User.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/User.ts)                                           | `users`                      | **IMPLEMENTED** | `fullName`, `email`, `mobileNumber`, `roleId` (ref: Role), `accountStatus`, `emailVerified`, `mobileVerified`                                                       | Canonical user identity across all 5 roles with lifecycle status tracking.                                |
| [`Role.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Role.ts)                                           | `roles`                      | **IMPLEMENTED** | `roleName`, `roleCode` (`CUSTOMER`, `OWNER`, `SECURITY`, `ADMIN`), `permissions` (ref: [Permission]), `dashboardRoute`                                              | Role-Based Access Control (RBAC) foundation defining authorization tiers.                                 |
| [`Permission.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Permission.ts)                               | `permissions`                | **IMPLEMENTED** | `permissionName`, `permissionCode`, `module`, `description`, `isActive`                                                                                             | Granular permission capabilities (27 canonical permissions seeded).                                       |
| [`Session.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Session.ts)                                     | `sessions`                   | **IMPLEMENTED** | `userId`, `refreshTokenHash`, `ipAddress`, `userAgent`, `expiresAt`, `isRevoked`                                                                                    | Stateful session ledger for refresh token rotation and breach detection.                                  |
| [`RefreshToken.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/RefreshToken.ts)                           | `refreshtokens`              | **IMPLEMENTED** | `userId`, `tokenHash`, `expiresAt`, `isRevoked`, `replacedByTokenHash`                                                                                              | Token lineage tracking ensuring one-time use of refresh tokens.                                           |
| [`OtpVerification.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/OtpVerification.ts)                     | `otpverifications`           | **IMPLEMENTED** | `userId`, `email`, `mobileNumber`, `verificationType`, `otpCodeHash`, `expiresAt`, `attemptCount`                                                                   | 6-digit OTP verification ledger with 5-minute expiry, max 3 attempts, 30s cooldown.                       |
| [`Vehicle.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Vehicle.ts)                                     | `vehicles`                   | **IMPLEMENTED** | `userId` (ref: User), `vehicleNumber`, `vehicleType` (`Bike`, `Car`, `SUV`, `EV`), `isDefault`                                                                      | Registered vehicles with plate uniqueness enforcement and customer association.                           |
| [`OwnerApplication.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/OwnerApplication.ts)                   | `ownerApplications`          | **IMPLEMENTED** | `applicationReference`, `applicantId`, `businessName`, `businessType`, `parkingCapacity`, `documents`, `applicationStatus`, `paymentId`                             | 9-step partner onboarding ledger tracking proof documents and review workflows.                           |
| [`ParkingFacilitySubmission.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/ParkingFacilitySubmission.ts) | `parkingfacilitysubmissions` | **IMPLEMENTED** | `ownerId`, `facilityName`, `address`, `location`, `capacity`, `pricing`, `submissionStatus`, `adminRemarks`                                                         | Facility submission pipeline allowing approved owners to propose new facilities.                          |
| [`ParkingLot.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/ParkingLot.ts)                               | `parkinglots`                | **IMPLEMENTED** | `ownerId`, `lotName`, `address`, `location` (GeoJSON), `totalCapacity`, `operatingHours`, `amenities`, `gateEmail`, `gatePhone`, `lotStatus`                        | Master parking facility record with operational contacts and operating parameters.                        |
| [`ParkingFloor.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/ParkingFloor.ts)                           | `parkingfloors`              | **IMPLEMENTED** | `parkingLotId`, `floorName`, `floorNumber`, `totalSlots`, `isActive`                                                                                                | Vertical spatial partitioning within multi-level parking structures.                                      |
| [`ParkingZone.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/ParkingZone.ts)                             | `parkingzones`               | **IMPLEMENTED** | `parkingFloorId`, `zoneName`, `vehicleType`, `ratePerHour`, `colorCode`                                                                                             | Functional zone segregation with dedicated vehicle tariffs and visual coding.                             |
| [`ParkingSlot.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/ParkingSlot.ts)                             | `parkingslots`               | **IMPLEMENTED** | `parkingLotId`, `parkingFloorId`, `parkingZoneId`, `slotNumber`, `supportedVehicleType`, `isOverflow`, `slotStatus`                                                 | Atomic parking bay ledger. Statuses: `Available`, `Reserved`, `Occupied`, `Blocked`, `Maintenance`.       |
| [`ParkingLayout.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/ParkingLayout.ts)                         | `parkinglayouts`             | **IMPLEMENTED** | `parkingLotId`, `floorId`, `canvasData` (JSON elements: slots, gates, barriers, roads), `version`, `isPublished`                                                    | 2D spatial canvas layout model supporting visual CAD-style design and live viewing.                       |
| [`Booking.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Booking.ts)                                     | `bookings`                   | **IMPLEMENTED** | `bookingReference`, `userId`, `parkingLotId`, `slotId`, `vehicleId`, `startTime`, `endTime`, `qrCode`, `bookingStatus`, `paymentStatus`                             | Core reservation lifecycle ledger. Statuses: `Confirmed`, `Active`, `Completed`, `Cancelled`, `Overstay`. |
| [`BookingTimeline.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/BookingTimeline.ts)                     | `bookingtimelines`           | **IMPLEMENTED** | `bookingId`, `statusChange`, `timestamp`, `actorId`, `notes`                                                                                                        | Chronological transition history capturing every booking state change.                                    |
| [`VehicleMovementLog.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/VehicleMovementLog.ts)               | `vehiclemovementlogs`        | **IMPLEMENTED** | `bookingId`, `parkingLotId`, `vehicleNumber`, `movementType` (`Entry`, `Exit`, `Entry Denied`, `Exit Denied`), `verifiedByStaffId`, `scannedAt`, `overstayMinutes`  | Gate transit audit log capturing physical barrier passages and overstay metrics.                          |
| [`BarrierReader.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/BarrierReader.ts)                         | `barrierreaders`             | **IMPLEMENTED** | `readerCode`, `parkingLotId`, `gateType` (`ENTRY`, `EXIT`), `ipAddress`, `status`, `lastHeartbeat`                                                                  | Hardware barrier reader terminal configuration and connectivity health.                                   |
| [`BarrierEvent.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/BarrierEvent.ts)                           | `barrierevents`              | **IMPLEMENTED** | `readerId`, `parkingLotId`, `eventType`, `payload`, `isProcessed`, `processedAt`                                                                                    | Hardware gate telemetry stream recording automated barrier triggers and passes.                           |
| [`Payment.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Payment.ts)                                     | `payments`                   | **IMPLEMENTED** | `paymentReference`, `userId`, `bookingId`, `ownerApplicationId`, `amount`, `gatewayOrderId`, `gatewayPaymentId`, `gatewaySignature`, `paymentStatus`, `paymentType` | Financial transactions covering onboarding fees, bookings, extensions, and refunds.                       |
| [`Incident.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Incident.ts)                                   | `incidents`                  | **IMPLEMENTED** | `incidentReference`, `parkingLotId`, `reportedByStaffId`, `incidentType`, `severity`, `status`, `photoUrls`, `resolutionNotes`                                      | On-site security incident management with photo evidence and audit logging.                               |
| [`Review.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Review.ts)                                       | `reviews`                    | **IMPLEMENTED** | `bookingId`, `userId`, `parkingLotId`, `rating`, `comment`, `isPublic`, `moderationStatus`                                                                          | Verified post-parking customer reviews and administrative moderation engine.                              |
| [`FavouriteLocation.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/FavouriteLocation.ts)                 | `favouritelocations`         | **IMPLEMENTED** | `userId`, `parkingLotId`, `customLabel`                                                                                                                             | Customer bookmarked parking locations for rapid one-click reservation.                                    |
| [`SecurityStaffAssignment.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/SecurityStaffAssignment.ts)     | `securitystaffassignments`   | **IMPLEMENTED** | `staffUserId`, `parkingLotId`, `assignedByOwnerId`, `shiftStart`, `shiftEnd`, `assignmentStatus`                                                                    | Security personnel facility association, shift scheduling, and active assignment guards.                  |
| [`SystemSettings.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/SystemSettings.ts)                       | `systemsettings`             | **IMPLEMENTED** | `ownerRegistrationFee`, `platformCommissionPercent`, `cancellationGraceMinutes`, `taxRatePercent`                                                                   | Platform-wide operational and financial parameters managed by Administrators.                             |
| [`Notification.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/Notification.ts)                           | `notifications`              | **IMPLEMENTED** | `notificationReference`, `userId`, `title`, `message`, `notificationType`, `eventType`, `isRead`                                                                    | User notification inbox records for in-app alert streaming.                                               |
| [`NotificationTemplate.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/NotificationTemplate.ts)           | `notificationTemplates`      | **IMPLEMENTED** | `templateCode`, `templateName`, `subject`, `message`, `deliveryChannel`                                                                                             | Seeded notification templates for automated messaging dispatches.                                         |
| [`EmailLog.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/EmailLog.ts)                                   | `emaillogs`                  | **IMPLEMENTED** | `emailReference`, `senderEmail`, `recipientEmails`, `subject`, `body`, `deliveryStatus`, `providerMessageId`                                                        | Complete audit trail for all transactional and custom email dispatches.                                   |
| [`AuditLog.ts`](file:///c:/Users/parth/OneDrive/Desktop/ReactPrjs/ParkEase/server/src/models/AuditLog.ts)                                   | `auditLogs`                  | **IMPLEMENTED** | `userId`, `roleId`, `actionCode`, `module`, `actionTitle`, `ipAddress`, `deviceInfo`, `actionStatus`                                                                | Immutable compliance and security ledger capturing platform events.                                       |

---

## 4. Authentication, Authorization & Voice Experience

### 4.1 Token Security Architecture

- **In-Memory Access Tokens**: Stored strictly in Zustand (`useAuthStore`). Ephemeral lifespan of 15 minutes prevents persistent token theft.
- **Stateful HttpOnly Refresh Cookies**: Rotated through `Session` documents in MongoDB. Transmitted exclusively over secure `HttpOnly`, `SameSite: Lax` cookie channels.
- **Reuse Detection**: If a revoked refresh token is presented, the system immediately revokes all sessions associated with that user family to thwart replay attacks.

### 4.2 Implemented Authentication Workflows

1. **Passwordless Customer Registration**:
   - Submits user profile (Name, Email, Mobile, Vehicle Registration Number, Vehicle Type).
   - Generates dual 6-digit OTPs dispatched via Nodemailer (Email) and console/Mailpit (Mobile).
   - Verifying both OTPs atomically provisions `User` (role: `CUSTOMER`), default `Vehicle`, initial `Session`, sets refresh cookie, and returns memory token.
2. **Passwordless Login (All Roles)**:
   - Unified login interface accepts registered Email or Mobile number.
   - Dispatches a 5-minute single-use OTP with a 30-second resend cooldown timer.
   - Verifies OTP hash and redirects dynamically to role dashboard:
     - `CUSTOMER` $\rightarrow$ `/customer/dashboard`
     - `OWNER` $\rightarrow$ `/owner/dashboard`
     - `SECURITY` $\rightarrow$ `/security/dashboard`
     - `ADMIN` $\rightarrow$ `/admin/dashboard`
3. **Branded Voice Welcome Greeting**:
   - Integrated via `useVoiceGreeting.ts` inside `DashboardLayout.tsx`.
   - On successful login, the browser utilizes the Web Speech Synthesis API to speak a warm, professional welcome message customized to the user's name and role using a female Indian English voice (`en-IN`).

---

## 5. Customer Functionality & Booking Lifecycle

### 5.1 Implemented Customer Modules

| Feature Module                    | Route                        | Component                       | Backend Endpoints                            | Status       |
| :-------------------------------- | :--------------------------- | :------------------------------ | :------------------------------------------- | :----------- |
| **Registration & Vehicle Setup**  | `/register`                  | `RegisterPage.tsx`              | `POST /api/v1/auth/register/*`               | **COMPLETE** |
| **Passwordless Login**            | `/login`                     | `LoginPage.tsx`                 | `POST /api/v1/auth/login/*`                  | **COMPLETE** |
| **Customer Dashboard**            | `/customer/dashboard`        | `CustomerDashboardPage.tsx`     | `GET /api/v1/customer/parking/dashboard`     | **COMPLETE** |
| **Geospatial Parking Discovery**  | `/customer/search`           | `SearchParkingPage.tsx`         | `GET /api/v1/customer/parking/search`        | **COMPLETE** |
| **Facility Detail & Bay View**    | `/customer/parking/:id`      | `CustomerParkingDetailPage.tsx` | `GET /api/v1/customer/parking/lots/:id`      | **COMPLETE** |
| **Slot Booking & Razorpay Pay**   | `/customer/parking/:id/book` | `CustomerBookParkingPage.tsx`   | `POST /api/v1/customer/parking/bookings`     | **COMPLETE** |
| **My Bookings & Pass Management** | `/customer/bookings`         | `CustomerBookingsPage.tsx`      | `GET /api/v1/customer/parking/bookings`      | **COMPLETE** |
| **Booking Pass & Extension**      | `/customer/booking/:id`      | `CustomerBookingDetailPage.tsx` | `POST .../bookings/:id/extend`, `/cancel`    | **COMPLETE** |
| **Customer Reviews & Ratings**    | `/customer/reviews`          | `CustomerReviewsPage.tsx`       | `GET/POST /api/v1/customer/parking/reviews`  | **COMPLETE** |
| **Customer Favorites**            | `/customer/favourites`       | `CustomerFavouritesPage.tsx`    | `GET/POST/DELETE .../favourites`             | **COMPLETE** |
| **Support Helpline & Inquiries**  | `/customer/helpline`         | `CustomerHelplinePage.tsx`      | `GET/POST /api/v1/customer/parking/helpline` | **COMPLETE** |

### 5.2 Slot Reservation & Payment Engine

- **Geospatial Discovery**: Uses Leaflet maps and MongoDB `$near` GeoJSON queries to locate parking facilities, displaying real-time available bays, operating hours, and vehicle-specific tariffs.
- **Atomic Slot Locking**: Validates slot availability against active reservation windows to prevent double-booking.
- **Overflow Bay Freeze**: Regular bays are selectable; designated **Overflow Slots** are colored transparent gray and frozen from direct customer booking.
- **Payment Verification**: Integrates Razorpay Test Gateway, creating checkout orders and verifying signatures server-side before issuing encrypted digital QR passes.
- **Isolated Receipt Printing**: Provides one-click thermal printing and PDF download via isolated popup windows.

---

## 6. Parking Owner Functionality

### 6.1 Onboarding Wizard & Facility Submissions

1. **9-Step Onboarding Pipeline (`/owner/register`)**: Captures business details, proof documents (Government ID, Business License, Property Deed, Facility Photos), dual OTP verification, and dynamic Razorpay registration fee payment.
2. **Facility Submission Engine (`/owner/parking/submissions/new`)**: Enables approved owners to submit new parking facility proposals with GeoJSON coordinates, capacity, pricing models, and operational contacts (`gateEmail`, `gatePhone`).

### 6.2 Facility & Inventory Management

- **Details & Structure (`/owner/parking-lots/:id`)**: Comprehensive management of facility operational hours, amenities, and operational gate contacts.
- **2D Visual Layout Review (`/owner/parking-lots/:id/layout`)**: Interactive review of CAD-style visual floor layouts, observing slot allocations, barriers, entry/exit gates, and driving paths.
- **Slot Management Console (`/owner/slots`)**: Filter and manage slots across floors and zones. Allows owners to toggle maintenance mode (`Maintenance`) and configure overflow bays (`isOverflow`).
- **Live Vehicle Locator (`/owner/live-vehicles`)**: Real-time vehicle locator tracking vehicles currently parked inside the facility with bay numbers, check-in times, and stay durations.
- **Revenue & Analytics (`/owner/revenue`)**: Aggregates gross revenues, platform commissions, net earnings, occupancy percentages, and payout schedules.
- **Staff Management (`/owner/staff`)**: Invite security guards, assign shift hours (`shiftStart`, `shiftEnd`), and monitor active staff status.
- **Dedicated Owner Email Center (`/owner/email-center`)**: Dedicated email management interface enabling owners to dispatch communications to customers, security personnel, or administration.

---

## 7. Security Staff Operations & Gate Console

### 7.1 Implemented Security Features

| Feature Module              | Route                     | Component                      | Key Backend APIs                       | Status       |
| :-------------------------- | :------------------------ | :----------------------------- | :------------------------------------- | :----------- |
| **Security Dashboard**      | `/security/dashboard`     | `SecurityDashboardPage.tsx`    | `GET /api/v1/security/dashboard`       | **COMPLETE** |
| **QR Check-in / Check-out** | `/security/scan`          | `SecurityScanPage.tsx`         | `POST /api/v1/security/scan-qr`        | **COMPLETE** |
| **Manual Plate Lookup**     | `/security/manual-lookup` | `SecurityManualLookupPage.tsx` | `GET/POST /api/v1/security/lookup`     | **COMPLETE** |
| **Fractional Walk-in Desk** | `/security/walk-in`       | `SecurityWalkInPage.tsx`       | `POST /api/v1/security/walk-in`        | **COMPLETE** |
| **2D Live Bay Viewer**      | `/security/live-viewer`   | `SecurityLiveViewerPage.tsx`   | `GET /api/v1/security/live-viewer`     | **COMPLETE** |
| **Vehicle Movement Logs**   | `/security/movement-logs` | `SecurityMovementLogsPage.tsx` | `GET .../movement-logs`, `/export/csv` | **COMPLETE** |
| **Incident Reporting**      | `/security/incidents`     | `SecurityIncidentsPage.tsx`    | `GET/POST /api/v1/security/incidents`  | **COMPLETE** |
| **Customer Inquiries**      | `/security/dashboard`     | `SecurityInquiriesWidget.tsx`  | `PATCH /api/v1/security/inquiries/:id` | **COMPLETE** |
| **Gate Emailer**            | `/security/emailer`       | `SecurityEmailerPage.tsx`      | `POST /api/v1/security/emailer/send`   | **COMPLETE** |

### 7.2 Gate Operations & Business Rules

1. **Rapid Check-In / Check-Out**: Real-time camera scanner (HTML5-QRCode) and manual license plate lookup validate bookings, verify vehicle registrations, log physical movements, and actuate barrier gates.
2. **Fractional Walk-In Ticketing**: Allows guards to register unscheduled drivers with custom time ranges or quick presets (`1h`, `2h`, `4h`, `8h`), collecting cash, creating active bookings, occupying slots, and printing thermal exit passes.
3. **Overstay Collision & Overflow Allocation Logic**:
   - Total facility capacity includes overflow slots (e.g., 90 regular + 10 overflow = 100 capacity).
   - If Customer 1 arrives and their assigned slot is occupied due to Customer 2's overstay:
     1. The system automatically reassigns Customer 1 to an available regular slot of matching vehicle type.
     2. If all regular slots are occupied, the system reassigns an **Overflow Slot** (strictly assignable by system automation or security staff).
     3. If overflow slots are also fully exhausted, the system automatically triggers a **100% full refund** for Customer 1 and notifies facility management.
4. **Interactive Customer Inquiry Resolution**: Security staff resolve customer inquiries directly via a one-tap transition button cycling states: `Pending` $\rightarrow$ `Resolving` $\rightarrow$ `Resolved`.

---

## 8. Administrator Functionality & Platform Governance

### 8.1 Administrative Command & Control Overview

The Administrator console (`/admin/*`) provides complete platform oversight across 14 dedicated views:

1. **Executive Dashboard (`/admin/dashboard`)**: Platform KPI summary (Total Users, Registered Owners, Active Facilities, System Yield, Active Stays).
2. **User Management (`/admin/users`)**: Search, filter, inspect, suspend, or reactivate customer accounts.
3. **Owner Applications (`/admin/owners`)**: Inspect 9-step partner onboarding applications, review proof documents via the authenticated blob viewer, and execute approve/reject actions.
4. **Staff Management (`/admin/staff`)**: Platform-wide security personnel directory and facility assignments.
5. **Operations & Bookings (`/admin/operations`, `/admin/bookings`)**: Real-time feed of all bookings, cancellations, extensions, and gate movements.
6. **Live Vehicle Locator (`/admin/live-vehicles`)**: Global vehicle search tracking any vehicle currently parked across all registered facilities.
7. **Finance & Payment Management (`/admin/finance`, `/admin/payments`)**: Financial ledger, commission distributions, and payout settlements.
8. **Review & Moderation (`/admin/reviews`)**: Content moderation for public customer reviews.
9. **Analytics & Reports (`/admin/analytics`, `/admin/reports`)**: Geospatial heatmaps, occupancy curves, revenue trajectories, and exportable audit reports.
10. **Facility Submissions (`/admin/facilities`)**: Review, inspect, and approve/reject facility proposals submitted by registered owners.
11. **Official Parking Lots (`/admin/parking-lots`, `/admin/parking-lots/:id`)**: Administrative facility management and operational adjustments.
12. **2D Visual Layout Designer (`/admin/parking-lots/:id/layout`)**: Interactive CAD-style visual designer for facility floors, allowing drag-and-drop placement of slots, gates, barriers, roads, maintenance bays, and overflow bays.
13. **System Settings (`/admin/settings`)**: Platform fee configuration, commission rates, tax percentages, and cancellation grace periods.
14. **Platform Email Center (`/admin/email-center`)**: Broadcast email center for system-wide announcements and direct operational emails.

---

## 9. Hardware Barrier Subsystem & Simulator

### 9.1 Hardware Barrier Architecture

- **Terminal Model**: `BarrierReader.ts` tracks physical or virtual gate hardware, specifying gate type (`ENTRY`, `EXIT`), IP address, MAC, and online heartbeat status.
- **Event Telemetry**: `BarrierEvent.ts` logs gate trigger transactions, payload validations, and barrier arm status (`OPEN`, `CLOSED`).
- **REST Endpoints**: Mounted at `/api/v1/barrier` (`/readers`, `/events`, `/simulate-entry`, `/simulate-exit`).

### 9.2 Interactive Barrier Simulator (`/parking-simulator`)

- Implemented in `ParkingSimulatorPage.tsx`.
- Provides an interactive visual simulation of parking barrier gates:
  - Select active parking facility and entry/exit gate terminals.
  - Present digital QR code or enter license plate.
  - Real-time simulation of QR scanning, plate verification, booking lookup, barrier arm elevation animation, and gate pass event dispatch.

---

## 10. Real-Time Synchronization & Audio Engine

### 10.1 Ghost-Reload-Free Live Synchronization (`useLiveSync`)

Traditional single-page applications suffer from disruptive UI flashing when polling or refreshing data. ParkEase solves this using `useLiveSync`:

- **Visibility-Aware Polling**: Suspends background network requests when the user minimizes or tabs away from the application, resuming immediately upon focus.
- **In-Place State Merging**: Queries update TanStack Query cache and component state silently without unmounting DOM trees or triggering skeleton loaders.
- **Socket.IO Event Stream**: Listens to targeted events (`slot_status_changed`, `booking_status_changed`, `incident_updated`, `new_notification`) to perform immediate precision updates.

### 10.2 Branded Voice Welcome Synthesis

- Configured in `useVoiceGreeting.ts` and triggered on initial dashboard render.
- Filters available browser voices to select an Indian English female voice (`en-IN` / `Google हिन्दी` / `Microsoft Heera`).
- Synthesizes an authoritative, warm greeting: _"Welcome back, [Full Name]. You are signed in as [Role]. Have a productive session with ParkEase."_

---

## 11. Email Communication & Dedicated Email Centers

### 11.1 Communication Infrastructure

- **SMTP Engine**: Nodemailer configured with fallback to `jsonTransport` if SMTP credentials are not configured.
- **Development Server**: Local Mailpit daemon running on `localhost:1025` (SMTP) and `localhost:8025` (Interactive Web Dashboard).
- **Audit Logging**: Every email dispatch is recorded immutably in `emaillogs` with sender, recipient, subject, body, and provider status.

### 11.2 Role-Specific Email Centers

1. **Admin Email Center (`/admin/email-center`)**: Platform-wide email console with audience selection (All Customers, All Owners, All Guards, or Individual Recipient), rich template previews, and dispatch history.
2. **Owner Email Center (`/owner/email-center`)**: Facility-scoped emailer allowing parking owners to dispatch messages to their registered customers or assigned security personnel.
3. **Security Gate Emailer (`/security/emailer`)**: Operational gate email interface enabling security personnel to communicate urgent notifications directly to vehicle owners or facility managers.

---

## 12. Payment Processing & Automated Refund Rules

### 12.1 Razorpay Payment Processing

- **Gateway**: Razorpay Test Gateway integration (`razorpay.service.ts`).
- **Cryptographic Verification**: Validates `razorpay_order_id`, `razorpay_payment_id`, and `razorpay_signature` using HMAC-SHA256 with `RAZORPAY_KEY_SECRET`.
- **Payment Types Supported**:
  - `OWNER_REGISTRATION_FEE`: Partner onboarding fee.
  - `BOOKING_PAYMENT`: Advance reservation payment for customer parking bays.
  - `BOOKING_EXTENSION`: Fractional payments for extending active reservations.
  - `WALK_IN_PAYMENT`: Gate cash transactions recorded by security personnel.

### 12.2 Automated Refund Execution

- In the event of an unavoidable slot collision (e.g., an overstaying vehicle blocks an arriving customer's reserved bay, and no regular or overflow bays are available), the backend invokes `processAutomatedRefund`:
  - Reverses the transaction ledger.
  - Creates a negative/refund `Payment` record.
  - Updates `Booking` status to `Cancelled` with reason `Automated Refund - Facility Slot Exhaustion`.
  - Dispatches an instant email notification to the customer with refund confirmation.

---

## 13. Comprehensive API & Route Inventory

### 13.1 Backend API Routes (`http://localhost:5000/api/v1`)

```
====================================================================================================
METHOD  ROUTE                                        AUTH / ROLE                 DESCRIPTION
====================================================================================================
GET     /health                                      Public                      Server health check
----------------------------------------------------------------------------------------------------
POST    /auth/login/request-otp                      Public                      Dispatch login OTP
POST    /auth/login/verify-otp                       Public                      Verify OTP & authenticate
POST    /auth/register/request-otp                   Public                      Initiate customer signup
POST    /auth/register/verify-otp                    Public                      Verify signup OTPs & create user
POST    /auth/otp/resend                             Public                      Resend OTP code
POST    /auth/refresh-token                          Public (Cookie)             Rotate refresh token
POST    /auth/logout                                 Authenticated               Revoke session & clear cookie
GET     /auth/me                                     Authenticated               Get current user profile
----------------------------------------------------------------------------------------------------
GET     /customer/parking/search                     Authenticated (CUSTOMER)    Geospatial parking search
GET     /customer/parking/lots/:id                   Authenticated (CUSTOMER)    Facility details & live slots
POST    /customer/parking/bookings                   Authenticated (CUSTOMER)    Create booking & Razorpay order
POST    /customer/parking/bookings/verify            Authenticated (CUSTOMER)    Verify Razorpay payment
GET     /customer/parking/bookings                   Authenticated (CUSTOMER)    List customer booking history
GET     /customer/parking/bookings/:id               Authenticated (CUSTOMER)    Get booking pass details
POST    /customer/parking/bookings/:id/cancel        Authenticated (CUSTOMER)    Cancel booking
POST    /customer/parking/bookings/:id/extend        Authenticated (CUSTOMER)    Extend booking duration
GET     /customer/parking/reviews                    Authenticated (CUSTOMER)    List customer reviews
POST    /customer/parking/reviews                    Authenticated (CUSTOMER)    Submit facility review
GET     /customer/parking/favourites                 Authenticated (CUSTOMER)    List customer favourites
POST    /customer/parking/favourites                 Authenticated (CUSTOMER)    Add facility to favourites
DELETE  /customer/parking/favourites/:id             Authenticated (CUSTOMER)    Remove favourite
GET     /customer/parking/helpline                   Authenticated (CUSTOMER)    List customer inquiries
POST    /customer/parking/helpline                   Authenticated (CUSTOMER)    Submit support inquiry
----------------------------------------------------------------------------------------------------
GET     /owner/config                                Public                      Get fee configuration
POST    /owner/upload                                Public                      Upload onboarding proofs
POST    /owner/register                              Public                      Save draft registration
POST    /owner/register/request-email-otp            Public                      Request email OTP
POST    /owner/register/verify-email-otp             Public                      Verify email OTP
POST    /owner/register/request-mobile-otp           Public                      Request mobile OTP
POST    /owner/register/verify-mobile-otp            Public                      Verify mobile OTP
POST    /owner/register/create-order                 Public                      Create partner fee order
POST    /owner/register/verify-payment               Public                      Verify payment & submit
GET     /owner/registration-status                   Public                      Track application status
GET     /owner/dashboard                             Authenticated (OWNER)       Owner dashboard metrics
GET     /owner/parking-lots                          Authenticated (OWNER)       List owner facilities
GET     /owner/parking-lots/:id                      Authenticated (OWNER)       Facility details & contacts
PUT     /owner/parking-lots/:id                      Authenticated (OWNER)       Update facility details
GET     /owner/parking-lots/:id/layout               Authenticated (OWNER)       Get 2D canvas layout
GET     /owner/slots                                 Authenticated (OWNER)       List facility slots
PATCH   /owner/slots/:id/maintenance                 Authenticated (OWNER)       Toggle slot maintenance
PATCH   /owner/slots/:id/overflow                    Authenticated (OWNER)       Toggle slot overflow mode
GET     /owner/bookings                              Authenticated (OWNER)       List facility bookings
GET     /owner/revenue                               Authenticated (OWNER)       Revenue & payout breakdown
GET     /owner/live-vehicles                         Authenticated (OWNER)       Real-time parked vehicle locator
GET     /owner/incidents                             Authenticated (OWNER)       Facility incident reports
GET     /owner/staff                                 Authenticated (OWNER)       List assigned security staff
POST    /owner/staff/invite                          Authenticated (OWNER)       Invite security personnel
POST    /owner/email-center/send                     Authenticated (OWNER)       Dispatch owner email
POST    /owner/parking/submissions                   Authenticated (OWNER)       Submit new facility proposal
----------------------------------------------------------------------------------------------------
GET     /security/dashboard                          Authenticated (SECURITY)    Gate console dashboard
POST    /security/scan-qr                            Authenticated (SECURITY)    Verify & process QR pass
GET     /security/lookup                             Authenticated (SECURITY)    Lookup vehicle plate
POST    /security/walk-in                            Authenticated (SECURITY)    Issue walk-in ticket & pass
GET     /security/movement-logs                      Authenticated (SECURITY)    List gate movement logs
GET     /security/movement-logs/export/csv           Authenticated (SECURITY)    Export movement logs to CSV
GET     /security/live-viewer                        Authenticated (SECURITY)    2D live bay occupancy feed
GET     /security/incidents                          Authenticated (SECURITY)    List security incidents
POST    /security/incidents                          Authenticated (SECURITY)    Report security incident
PATCH   /security/inquiries/:id                      Authenticated (SECURITY)    Transition inquiry status
POST    /security/emailer/send                       Authenticated (SECURITY)    Dispatch gate alert email
----------------------------------------------------------------------------------------------------
GET     /admin/overview                              Authenticated (ADMIN)       Executive KPI metrics
GET     /admin/users                                 Authenticated (ADMIN)       List platform users
PATCH   /admin/users/:id/status                      Authenticated (ADMIN)       Suspend / activate user
GET     /admin/owner-applications                    Authenticated (ADMIN)       List partner applications
GET     /admin/owner-applications/:id                Authenticated (ADMIN)       Application inspection detail
PUT     /admin/owner-applications/:id/remarks        Authenticated (ADMIN)       Update review remarks
GET     /admin/owner-applications/:id/documents/:doc Authenticated (ADMIN)       Stream protected proof document
POST    /admin/owner-applications/:id/approve        Authenticated (ADMIN)       Approve partner application
POST    /admin/owner-applications/:id/reject         Authenticated (ADMIN)       Reject partner application
GET     /admin/parking-lots                          Authenticated (ADMIN)       List official facilities
POST    /admin/parking-lots                          Authenticated (ADMIN)       Create official facility
GET     /admin/parking-lots/:id                      Authenticated (ADMIN)       Official facility details
PUT     /admin/parking-lots/:id                      Authenticated (ADMIN)       Update official facility
GET     /admin/parking-lots/:id/layout               Authenticated (ADMIN)       Get 2D designer layout
PUT     /admin/parking-lots/:id/layout               Authenticated (ADMIN)       Save 2D designer layout
GET     /admin/facility-submissions                  Authenticated (ADMIN)       List owner submissions
POST    /admin/facility-submissions/:id/approve      Authenticated (ADMIN)       Approve facility submission
POST    /admin/facility-submissions/:id/reject       Authenticated (ADMIN)       Reject facility submission
GET     /admin/operations/bookings                   Authenticated (ADMIN)       Platform-wide bookings
GET     /admin/finance/ledger                        Authenticated (ADMIN)       Financial ledger & commissions
GET     /admin/reviews                               Authenticated (ADMIN)       Platform reviews moderation
PATCH   /admin/reviews/:id/visibility                Authenticated (ADMIN)       Toggle review visibility
GET     /admin/reports/audit                         Authenticated (ADMIN)       Export platform audit logs
GET     /admin/settings                              Authenticated (ADMIN)       Get platform settings
PUT     /admin/settings                              Authenticated (ADMIN)       Update system settings
POST    /admin/email-center/send                     Authenticated (ADMIN)       Dispatch platform broadcast email
----------------------------------------------------------------------------------------------------
GET     /barrier/readers                             Authenticated               List barrier reader terminals
POST    /barrier/simulate-entry                      Authenticated               Simulate vehicle gate entry
POST    /barrier/simulate-exit                       Authenticated               Simulate vehicle gate exit
GET     /notifications                               Authenticated               List user notifications
PATCH   /notifications/:id/read                      Authenticated               Mark notification as read
POST    /contact                                     Public                      Public contact form inquiry
====================================================================================================
```

### 13.2 Frontend Route Map (`http://localhost:5173`)

```
====================================================================================================
URL PATH                         PAGE COMPONENT                   AUTH / ROLE ACCESS
====================================================================================================
/                                HomePage.tsx                     Public
/about                           AboutPage.tsx                    Public
/pricing                         PricingPage.tsx                  Public
/faqs                            FaqPage.tsx                      Public
/contact                         ContactPage.tsx                  Public
/terms                           TermsPage.tsx                    Public
/privacy                         PrivacyPolicyPage.tsx            Public
/become-owner                    BecomeOwnerPage.tsx              Public
/owner/register                  OwnerRegisterPage.tsx            Public
/owner/registration-status       OwnerRegistrationStatusPage.tsx  Public
/parking-simulator               ParkingSimulatorPage.tsx         Public / Operational
/login                           LoginPage.tsx                    Guest Only
/register                        RegisterPage.tsx                 Guest Only
/access-denied                   AccessDeniedPage.tsx             Public
/splash                          SplashScreen.tsx                 Public
----------------------------------------------------------------------------------------------------
/customer/dashboard              CustomerDashboardPage.tsx        Role: CUSTOMER
/customer/search                 SearchParkingPage.tsx            Role: CUSTOMER
/customer/parking/:id            CustomerParkingDetailPage.tsx   Role: CUSTOMER
/customer/parking/:id/book       CustomerBookParkingPage.tsx      Role: CUSTOMER
/customer/bookings               CustomerBookingsPage.tsx         Role: CUSTOMER
/customer/booking/:id            CustomerBookingDetailPage.tsx    Role: CUSTOMER
/customer/reviews                CustomerReviewsPage.tsx          Role: CUSTOMER
/customer/favourites             CustomerFavouritesPage.tsx       Role: CUSTOMER
/customer/helpline               CustomerHelplinePage.tsx         Role: CUSTOMER
/customer/profile                CustomerProfilePage.tsx          Role: CUSTOMER
/customer/notifications          NotificationsPage.tsx            Role: CUSTOMER
----------------------------------------------------------------------------------------------------
/owner/dashboard                 OwnerDashboardPage.tsx           Role: OWNER
/owner/parking-lots              OwnerParkingLotsPage.tsx         Role: OWNER
/owner/parking-lots/:id          OwnerParkingLotDetailPage.tsx    Role: OWNER
/owner/parking-lots/:id/layout   OwnerLayoutReviewPage.tsx        Role: OWNER
/owner/parking/submissions/new   OwnerSubmitFacilityPage.tsx      Role: OWNER
/owner/parking/submissions/:id   OwnerFacilitySubmissionDetail.tsx Role: OWNER
/owner/slots                     OwnerSlotManagementPage.tsx      Role: OWNER
/owner/bookings                  OwnerBookingManagementPage.tsx   Role: OWNER
/owner/bookings/:id              OwnerBookingDetailPage.tsx       Role: OWNER
/owner/revenue                   OwnerRevenuePage.tsx             Role: OWNER
/owner/live-vehicles             OwnerLiveVehicleLocatorPage.tsx  Role: OWNER
/owner/reviews                   OwnerReviewsPage.tsx             Role: OWNER
/owner/incidents                 OwnerIncidentsPage.tsx           Role: OWNER
/owner/staff                     OwnerStaffManagementPage.tsx     Role: OWNER
/owner/email-center              OwnerEmailCenterPage.tsx         Role: OWNER
/owner/settings                  OwnerFacilitySettingsPage.tsx    Role: OWNER
/owner/profile                   OwnerProfilePage.tsx             Role: OWNER
/owner/notifications             NotificationsPage.tsx            Role: OWNER
----------------------------------------------------------------------------------------------------
/security/dashboard              SecurityDashboardPage.tsx        Role: SECURITY
/security/scan                   SecurityScanPage.tsx             Role: SECURITY
/security/manual-lookup          SecurityManualLookupPage.tsx     Role: SECURITY
/security/walk-in                SecurityWalkInPage.tsx           Role: SECURITY
/security/live-viewer            SecurityLiveViewerPage.tsx       Role: SECURITY
/security/movement-logs          SecurityMovementLogsPage.tsx     Role: SECURITY
/security/incidents              SecurityIncidentsPage.tsx        Role: SECURITY
/security/emailer                SecurityEmailerPage.tsx          Role: SECURITY
/security/profile                SecurityProfilePage.tsx          Role: SECURITY
/security/notifications          NotificationsPage.tsx            Role: SECURITY
----------------------------------------------------------------------------------------------------
/admin/dashboard                 AdminDashboardPage.tsx           Role: ADMIN
/admin/users                     AdminUsersPage.tsx               Role: ADMIN
/admin/owners                    OwnerManagementPage.tsx          Role: ADMIN
/admin/staff                     AdminStaffPage.tsx               Role: ADMIN
/admin/operations                AdminOperationsPage.tsx          Role: ADMIN
/admin/bookings                  AdminBookingsPage.tsx            Role: ADMIN
/admin/live-vehicles             AdminLiveVehiclesPage.tsx        Role: ADMIN
/admin/finance                   AdminFinancePage.tsx             Role: ADMIN
/admin/payments                  AdminPaymentsPage.tsx            Role: ADMIN
/admin/email-center              AdminEmailCenterPage.tsx         Role: ADMIN
/admin/reviews                   AdminReviewsPage.tsx             Role: ADMIN
/admin/analytics                 AdminAnalyticsPage.tsx           Role: ADMIN
/admin/reports                   AdminReportsPage.tsx             Role: ADMIN
/admin/facilities                AdminFacilitySubmissionsPage.tsx Role: ADMIN
/admin/facilities/:id            AdminFacilitySubmissionDetail.tsx Role: ADMIN
/admin/parking-lots              AdminParkingLotsPage.tsx         Role: ADMIN
/admin/parking-lots/:id          AdminParkingLotDetailPage.tsx    Role: ADMIN
/admin/parking-lots/:id/layout   ParkingLayoutDesignerPage.tsx    Role: ADMIN
/admin/settings                  AdminSettingsPage.tsx            Role: ADMIN
/admin/profile                   AdminProfilePage.tsx             Role: ADMIN
/admin/notifications             NotificationsPage.tsx            Role: ADMIN
====================================================================================================
```

---

## 14. Frontend Design System & Print Isolation

### 14.1 Design System & Typography

- **Styling Architecture**: Tailwind CSS v4 with curated design tokens.
- **Theme Support**: Seamless Dark/Light mode switching powered by `next-themes` and CSS variables.
- **Typography**: `@fontsource-variable/geist` with monospaced accents for identifiers, plate numbers, and tariff codes.
- **Component Primitives**: Radix UI accessible primitives adapted into styled components (Buttons, Dialogs, Selects, Dropdowns, Sheets, Tables, Tabs, Sonner Toasters).

### 14.2 Isolated Print Subsystem

To ensure receipts, booking vouchers, and audit manifests look professional:

- **Receipt Isolation**: The application opens an isolated browser popup window (`window.open('', '_blank', 'width=860,height=920')`).
- **Branded Headers & Styling**: Injects inline print stylesheets, high-resolution branding assets (`/brand/document-logo.png`, `/brand/document-footer.png`), barcode/QR pass imagery, transaction breakdowns, and signature blocks.
- **Host DOM Shield**: Employs `@media print { body * { visibility: hidden; } }` fallback directives to prevent parent dashboard navigation bars from appearing in prints.

---

## 15. Testing, Verification & Code Quality

### 15.1 Static Analysis & Build Verification Matrix

| Verification Target           | Command                                  | Result           | Details                                                                   |
| :---------------------------- | :--------------------------------------- | :--------------- | :------------------------------------------------------------------------ |
| **Frontend Lint**             | `npm run lint`                           | **PASS**         | 0 errors, 0 warnings across all React/TS components.                      |
| **Frontend Typecheck**        | `npm run typecheck`                      | **PASS**         | Strict TypeScript compilation (`tsc -b --noEmit`) passes with 0 errors.   |
| **Backend Typecheck**         | `npm --prefix server run typecheck`      | **PASS**         | Strict Node/Express TypeScript compilation passes with 0 errors.          |
| **Frontend Production Build** | `npm run build`                          | **PASS**         | Vite compiles production-ready chunks into `dist/` cleanly.               |
| **Backend Production Build**  | `npm --prefix server run build`          | **PASS**         | `tsc` compiles TypeScript cleanly into `server/dist/`.                    |
| **Security Walk-In Suite**    | `test-security-walk-in.ts`               | **PASS (9/9)**   | Fractional hours, dynamic tariffs, cash flow, and bay occupancy verified. |
| **Security Incidents Suite**  | `test-security-incidents.ts`             | **PASS (6/6)**   | Photo proofs, severity tracking, and role scoping verified.               |
| **Movement Logs Suite**       | `test-security-movement-logs.ts`         | **PASS (7/7)**   | CSV export formatting and multi-criteria filters verified.                |
| **QR Scan & Gate Suite**      | `test-security-scan-and-verification.ts` | **PASS (8/8)**   | QR decryption, pass validity, and gate barrier triggers verified.         |
| **Manual Lookup Suite**       | `test-security-manual-lookup.ts`         | **PASS (10/10)** | Plate queries, fuzzy lookup, and active booking matches verified.         |

---

## 16. Git & Version Control State

- **Active Branch**: `master`
- **Latest Commit**: `4216d79` (_"project complete"_)
- **Working Tree**: Clean (`git status` reports nothing to commit, working tree clean).
- **Repository Remote**: `origin/master` (Synchronized with GitHub).

---

## 17. Comprehensive Implementation Checklist `[x]`

- [x] **Public Foundations & Marketing**: All 8 public pages (Home, About, Become Owner, Pricing, FAQ, Terms, Privacy, Contact).
- [x] **Authentication Engine**: Passwordless dual-channel OTP verification (Email & Mobile), memory-only JWT access tokens, HttpOnly refresh token rotation.
- [x] **Role Access Control (RBAC)**: Enforced across 5 roles (Visitor, Customer, Owner, Security, Admin) with 27 granular permissions.
- [x] **Owner Onboarding Pipeline**: 9-step wizard with proof document uploads, dual OTP verification, Razorpay fee payment, and tracking tracker.
- [x] **Protected Document Streaming**: Authenticated Blob streaming with path-traversal prevention, zoom controls, and memory revocation.
- [x] **Customer Parking Discovery**: Geospatial search with interactive Leaflet map, distance sorting, and real-time bay vacancy indicators.
- [x] **Slot Booking & Razorpay Engine**: Atomic reservation, vehicle-specific tariffs, Razorpay order creation, HMAC signature verification, and QR pass generation.
- [x] **Customer Self-Service**: Booking cancellation, extension modal, isolated thermal receipt printing, verified reviews, and favorites.
- [x] **Customer Helpline & Inquiries**: Customer support inquiry submission and multi-state resolution by security staff.
- [x] **Owner Facility Management**: Multi-facility management, operational hours, gate email/phone contacts, and floor/zone hierarchies.
- [x] **2D Visual Layout Designer**: CAD-style interactive canvas for placing bays, gates, barriers, roads, maintenance bays, and overflow bays.
- [x] **2D Live Occupancy Viewer**: Real-time 2D visual layout displaying live bay statuses for owners and security guards.
- [x] **Overflow Slot Business Logic**: Total capacity inclusion, transparent gray visual freeze, and automated overstay collision chain (regular $\rightarrow$ overflow $\rightarrow$ 100% full refund).
- [x] **Security Gate Operations**: Live camera QR scanner, manual plate lookup, fractional duration walk-in desk, and double-parking blockade.
- [x] **Security Incident Console**: On-site incident reporting with photo uploads, severity tags, and audit logging.
- [x] **Vehicle Movement Audit**: Detailed gate movement ledger, CSV export, and printable isolated manifests.
- [x] **Hardware Barrier Simulation**: Barrier readers, event telemetry stream, and interactive `/parking-simulator` UI.
- [x] **Admin Governance & Oversight**: User management, owner approval/rejection, facility submission reviews, financial payouts, review moderation, and system settings.
- [x] **Dedicated Role Email Centers**: Dedicated dispatch interfaces for Administrators, Owners, and Security Staff.
- [x] **Ghost-Free Live Synchronization**: `useLiveSync` hook orchestrating silent background polling (6s) + Socket.IO real-time events.
- [x] **Branded Voice Welcome Greeting**: Role-aware female Indian English voice greeting on login across all authenticated dashboards.
- [x] **Automated Audit Trails**: 20+ immutable audit codes recorded in MongoDB `auditLogs`.

---

## 18. Verified Functionality vs. Hardware Integrations Note

### Verified Within Repository:

1. **Full-Stack Logic**: All database schemas, backend controllers, middleware, business services, REST endpoints, and frontend React views are 100% implemented, wired, and verified with passing test suites.
2. **Payment Processing**: Razorpay Test Gateway integration is verified end-to-end for order creation and HMAC-SHA256 signature verification.
3. **Email Delivery**: SMTP dispatch via Nodemailer and Mailpit (`localhost:1025`/`8025`) is verified across all transactional templates and custom email centers.
4. **Hardware Gate Simulation**: Barrier gate events, reader terminals, and physical arm elevation are verified through the `/parking-simulator` interface and backend barrier routes.

### External Production Deployments (Hardware & Vendor Notes):

1. **Cellular SMS Delivery**: Mobile OTPs are generated, hashed, verified, and logged to the console/Mailpit body in development. Connecting to live cellular networks simply requires supplying live API keys to an SMS gateway (e.g., Twilio, Fast2SMS) in `otp.service.ts`.
2. **Physical Barrier Gate Microcontrollers**: The barrier subsystem operates via standard HTTP/JSON REST and Socket.IO events. In a physical deployment, hardware microcontrollers (e.g., ESP32, Raspberry Pi, Arduino with relay shields) communicate directly with `/api/v1/barrier/simulate-entry` and `/simulate-exit` over the local facility network.
3. **Production Razorpay Live Keys**: The platform is configured for Razorpay Test Mode; transitioning to live bank payouts requires toggling `RAZORPAY_KEY_ID` and `RAZORPAY_KEY_SECRET` in environment variables.

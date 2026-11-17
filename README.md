# Quorvix — Digital Publishing & Access Control Platform

**Quorvix** is an enterprise-grade digital publishing, rights management, and access control platform designed to securely deliver digital books, academic journals, and research documents to subscription-based users.

The system enforces granular digital rights, tracks reading engagement and session metrics, protects intellectual property by preventing unauthorized downloads, and provides an end-to-end reading experience with PDF-only viewer rendering and reader reviews.

---

## Architecture Overview

Quorvix is engineered using a resilient, event-driven Spring Boot & Spring Cloud microservices architecture communicating via a unified React single-page frontend.

```
                           ┌────────────────────────┐
                           │      React + Vite      │
                           │   Frontend (Port 8443) │
                           └───────────┬────────────┘
                                       │ HTTP / REST
                                       ▼
                           ┌────────────────────────┐
                           │   Spring Cloud Gateway │
                           │       (Port 8080)      │
                           └───────────┬────────────┘
                                       │
            ┌──────────────────────────┼──────────────────────────┐
            │ lb://                    │ lb://                    │ lb://
            ▼                          ▼                          ▼
   ┌─────────────────┐        ┌─────────────────┐        ┌─────────────────┐
   │  auth-service   │        │ content-service │        │ access-service  │
   │   (Port 8081)   │        │   (Port 8082)   │        │   (Port 8083)   │
   └────────┬────────┘        └────────┬────────┘        └────────┬────────┘
            │                          │                          │
            └──────────────────────────┼──────────────────────────┘
                                       │
                                       ▼
                              ┌─────────────────┐
                              │  usage-service  │
                              │   (Port 8084)   │
                              └────────┬────────┘
                                       │
                    ┌──────────────────┴──────────────────┐
                    ▼                                     ▼
        ┌───────────────────────┐             ┌───────────────────────┐
        │     Eureka Server     │             │     MySQL 8.0 RDBMS   │
        │      (Port 8761)      │             │      (Port 3306)      │
        └───────────────────────┘             └───────────────────────┘
```

---

## Microservices Breakdown

### 1. Eureka Server (`Port 8761`)
- **Technology**: Spring Cloud Netflix Eureka Server.
- **Responsibility**: Dynamic service registry and heartbeat monitoring.
- All microservices register dynamically on startup, enabling seamless client-side load balancing (`lb://`).

### 2. API Gateway (`Port 8080`)
- **Technology**: Spring Cloud Gateway (Reactive Netty).
- **Responsibility**: Single unified entry point for all client requests.
  - Reverse proxies routes:
    - `/api/auth/**` &rarr; `lb://auth-service`
    - `/api/content/**` &rarr; `lb://content-service`
    - `/api/access/**` &rarr; `lb://access-service`
    - `/api/usage/**` &rarr; `lb://usage-service`
  - CORS configuration enabling cross-origin communication with the frontend.
  - JWT token validation and route security.

### 3. Auth Service (`Port 8081`)
- **Technology**: Spring Boot, Spring Security, BCrypt, JJWT (RS256).
- **Responsibility**: Identity & access management.
  - Asymmetric cryptographic JWT issuance (RS256 private/public keypair).
  - Clean registration and sign-in workflows without hardcoded demo accounts.
  - Full CRUD operations for platform administrators on `/api/auth/users`.
  - Database schema: `quorvix_auth` (`users`, `roles`, `user_roles`, `refresh_tokens`).

### 4. Content Service (`Port 8082`)
- **Technology**: Spring Boot, Spring Data JPA, MySQL LongText storage.
- **Responsibility**: Publication cataloging & document security.
  - Divided into 4 disciplines:
    1. **Science and Technology**
    2. **Arts and Humanities**
    3. **Social Sciences**
    4. **Medicine and Health Sciences**
  - **PDF-Only Document Upload**: Administrators attach `.pdf` documents directly, which are stored securely in MySQL (`pdf_data`, `pdf_name`).
  - **Reviews & Ratings**: Interactive 1-to-5 star rating and reader discussion system stored in `content_reviews`.
  - Database schema: `quorvix_content` (`content_items`, `categories`, `content_reviews`, `authors`).

### 5. Access Service (`Port 8083`)
- **Technology**: Spring Boot, Spring Data JPA.
- **Responsibility**: Subscription plan management & digital permissions.
  - Manages subscription tiers: **Reader** (₹829/mo), **Scholar** (₹2,079/mo), and **Institution** (₹7,499/yr).
  - Enforces access rules: unauthenticated users cannot access digital resources.
  - Database schema: `quorvix_access` (`subscription_plans`, `user_subscriptions`, `entitlements`, `access_logs`).

### 6. Usage Service (`Port 8084`)
- **Technology**: Spring Boot, Spring Data JPA.
- **Responsibility**: Engagement tracking & activity logging.
  - Audits user actions in real-time (`Opened publication PDF reader in fullscreen`, `Created publication`, etc.).
  - Tracks reading duration, progress percent, and platform settings.
  - Database schema: `quorvix_usage` (`activity_logs`, `reading_sessions`, `reading_progress`, `platform_settings`).

### 7. Frontend Client (`Port 8443`)
- **Technology**: React 19, Vite, Tailwind CSS, Lucide Icons, Framer Motion.
- **Responsibility**: Single-page reader and administrator portal.
  - **Public Pages**: Modern landing page (`Home`), `Pricing`, `About`, `Login`, `Register`.
  - **Protected User Portal**: Reader dashboard with live "Recent opens", catalog browsing by discipline, publication details with reviews, and full-screen protected PDF reader.
  - **Protected Admin Portal**: Administration dashboard, User CRUD management, PDF Publication creation/editing, Subscription plan controls, Activity audit logs, and Platform settings.

---

## Security & Digital Rights Management (DRM)

- **Asymmetric Token Cryptography**: RS256 token generation guarantees tamper-proof verification between services.
- **Protected PDF Rendering**: Content is rendered in a dedicated full-screen viewer (`#toolbar=0&navpanes=0&view=FitH`) with direct download links removed, ensuring content remains strictly within the platform.
- **Role-Based Access Control**: Route guards (`UserRoute`, `AdminRoute`, `ReaderRoute`) prevent privilege escalation and unauthorized access.

---

## Database Schemas & Storage (MySQL 8.0)

All data is stored in local MySQL (`127.0.0.1:3306`):
- `quorvix_auth`: Credentials (BCrypt hashed), roles, token records.
- `quorvix_content`: Editorial metadata, categories, binary PDF streams, reviews.
- `quorvix_access`: Subscription tiers, active entitlements, access logs.
- `quorvix_usage`: Live audit logs, session durations, reading progress.

---

## How to Run the Platform

### Prerequisites
1. **Java JDK 17+** (JDK 21 recommended)
2. **Node.js 18+** & npm
3. **MySQL Server 8.0** running on port `3306` (configured for database user `root`)

### Single-Command Startup
To start all 6 microservices and the frontend dev server concurrently with colored live log streaming:

```bash
npm run dev:all
```

Once running, access the web applications at:
- **Frontend Application**: [http://localhost:8443](http://localhost:8443)
- **Eureka Service Dashboard**: [http://localhost:8761](http://localhost:8761)
- **API Gateway Endpoint**: [http://localhost:8080/api](http://localhost:8080/api)

Press `Ctrl + C` in the terminal to cleanly terminate all services simultaneously.

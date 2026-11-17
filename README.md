# Quorvix

Quorvix is an enterprise digital publishing and access control platform delivering digital books, academic journals, and research documents to subscription-based users.

## Architecture

- **Eureka Server** (`8761`): Service Discovery & Registry
- **API Gateway** (`8080`): Unified Entry Point & Routing
- **Auth Service** (`8081`): RS256 Asymmetric JWT Authentication & User Management
- **Content Service** (`8082`): Digital Publications, PDF Storage & Reviews
- **Access Service** (`8083`): Permission Entitlements & Subscription Plans
- **Usage Service** (`8084`): Reading Metrics, Sessions & Activity Logging
- **Frontend** (`8443`): React + Vite UI

## Quick Start

### Run All Services and Frontend:
```bash
npm run dev:all
```

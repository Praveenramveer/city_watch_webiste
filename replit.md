# AmberAlert - Missing Person Alert System

## Overview

AmberAlert is a community-driven missing person alert system for India. The application allows citizens to register for location-based alerts and enables administrators to broadcast emergency notifications about missing persons. The system consists of a React frontend with a Node.js/Express backend, using PostgreSQL for data persistence.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight alternative to React Router)
- **State Management**: TanStack React Query for server state
- **UI Components**: Shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **Animations**: Framer Motion for page transitions and micro-interactions
- **Form Handling**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript compiled with TSX for development, esbuild for production
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response handling
- **Session Management**: Express-session with in-memory or PostgreSQL-backed storage
- **File Uploads**: Multer middleware for handling photo uploads

### Data Layer
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema Location**: `shared/schema.ts` contains all table definitions
- **Schema Sync**: Use `npm run db:push` to push schema changes to database
- **Storage Pattern**: Abstracted storage interface (`IStorage`) in `server/storage.ts` allows swapping between in-memory (MVP) and database implementations

### Build System
- **Development**: Vite dev server with HMR for frontend, TSX for backend hot-reload
- **Production Build**: Custom build script (`script/build.ts`) bundles frontend with Vite and backend with esbuild
- **Output**: Production files go to `dist/` directory

### Key Design Decisions

1. **Shared Schema Types**: The `shared/` directory contains database schemas and API route definitions, ensuring type safety across frontend and backend without code duplication.

2. **In-Memory Storage Fallback**: The storage layer gracefully handles missing DATABASE_URL, enabling rapid prototyping without database setup.

3. **Session-Based Admin Auth**: Simple admin authentication using environment variable `ADMIN_KEY` and session storage, suitable for single-admin scenarios.

4. **Component Library**: Shadcn/ui provides accessible, customizable components that integrate seamlessly with the design system.

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle Kit**: Database migration and schema management tool

### Environment Variables Required
- `DATABASE_URL`: PostgreSQL connection string
- `ADMIN_KEY`: Secret key for admin authentication
- `SESSION_SECRET`: Express session encryption key (falls back to temp value in development)

### Key NPM Packages
- `drizzle-orm` / `drizzle-zod`: Database ORM and Zod schema generation
- `@tanstack/react-query`: Async state management
- `zod`: Runtime type validation for API contracts
- `multer`: Multipart form data handling for file uploads
- `framer-motion`: Animation library
- `wouter`: Lightweight client-side routing

### Replit-Specific Integrations
- `@replit/vite-plugin-runtime-error-modal`: Enhanced error display in development
- `@replit/vite-plugin-cartographer`: Development tooling for Replit environment
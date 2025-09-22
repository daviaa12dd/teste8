# Overview

Lipi is a SaaS web application that replicates Notion.so functionality, featuring real-time collaboration and customizable workspaces. Built as a modern full-stack application using Next.js 15 with the App Router, it provides a comprehensive workspace management system with file organization, real-time collaboration features, and subscription-based access control.

## Recent Changes (September 22, 2025)
- **Replit Environment Setup**: Successfully configured for Replit environment
- **Database**: PostgreSQL database set up and schema migrated
- **Workflow Configuration**: Next.js dev server running on port 5000 with proper host binding
- **Environment Variables**: Configured with SKIP_ENV_VALIDATION for development
- **Assets**: Added office-cubicle.svg illustration to fix missing asset warnings
- **Deployment**: Configured autoscale deployment target for production

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: Next.js 15 with App Router and TypeScript
- **UI Library**: shadcn/ui components built on Radix UI primitives
- **Styling**: TailwindCSS with CSS variables for theming
- **State Management**: Valtio for global application state management
- **Forms**: React Hook Form with Zod validation schemas
- **Theming**: next-themes for dark/light mode support

## Backend Architecture
- **API Layer**: Next.js API routes with server actions
- **Authentication**: NextAuth.js v5 with multiple providers (Google, GitHub, Credentials)
- **Database ORM**: Drizzle ORM with PostgreSQL driver
- **Rate Limiting**: Upstash Redis for production rate limiting
- **File Management**: Hierarchical folder/file structure with trash functionality

## Data Model
The application uses a multi-tenant architecture with the following core entities:
- **Users**: Authentication and profile management
- **Workspaces**: Top-level containers for user content
- **Folders**: Hierarchical organization structure
- **Files**: Document content with metadata
- **Collaborators**: Workspace sharing and permissions
- **Subscriptions**: Stripe integration for billing management

## Authentication & Authorization
- **Session Strategy**: JWT-based sessions with NextAuth.js
- **Provider Support**: OAuth (Google, GitHub) and credentials-based authentication
- **Route Protection**: Middleware-based authentication with public/protected route definitions
- **User Management**: Email verification and password reset functionality

## Real-time Features
- **State Synchronization**: Client-side state management with Valtio for real-time updates
- **Collaborative Editing**: Foundation for multi-user document editing
- **Live Updates**: Optimistic UI updates with server synchronization

## Performance Optimizations
- **Partial Prerendering**: Next.js PPR for improved loading performance
- **React Compiler**: Production builds use React Compiler for optimization
- **Image Optimization**: Next.js Image component with remote pattern support
- **Bundle Optimization**: Turbopack for development builds

# External Dependencies

## Database & Storage
- **PostgreSQL**: Primary database (configured for Replit environment)
- **Drizzle ORM**: Type-safe database operations with migration support

## Authentication Services
- **NextAuth.js**: Authentication framework with adapter pattern
- **OAuth Providers**: Google and GitHub for social authentication
- **bcryptjs**: Password hashing for credential-based authentication

## Payment Processing
- **Stripe**: Subscription management and payment processing
- **Webhook Integration**: Real-time subscription status updates

## Infrastructure Services
- **Upstash Redis**: Rate limiting and caching (production only)
- **Vercel Analytics**: Application performance monitoring
- **Docker**: Containerized deployment support

## Development Tools
- **Kirimase**: Project scaffolding and code generation
- **Drizzle Kit**: Database schema management and migrations
- **Husky**: Git hooks for code quality enforcement
- **Prettier**: Code formatting with caching support

## UI/UX Libraries
- **Radix UI**: Headless component primitives
- **Lucide React**: Icon library
- **Emoji Picker React**: Emoji selection component
- **Sonner**: Toast notifications
- **React Resizable Panels**: Layout management
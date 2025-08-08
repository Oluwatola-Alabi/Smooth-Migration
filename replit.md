# Overview

Smooth Migration is a comprehensive international relocation planning platform that helps users manage their move with AI-powered checklists and expert guidance. The application provides personalized task management, timeline planning, service recommendations, and an AI assistant to guide users through the complex process of international relocation.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query (React Query) for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables for theming
- **Form Handling**: React Hook Form with Zod schema validation

## Backend Architecture
- **Runtime**: Node.js with Express.js REST API
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Authentication**: Replit Auth integration with OpenID Connect
- **Session Management**: Express sessions with PostgreSQL session store
- **API Design**: RESTful endpoints with proper error handling and logging middleware

## Data Storage Solutions
- **Primary Database**: PostgreSQL via Neon serverless database
- **ORM**: Drizzle ORM with schema-first approach using TypeScript
- **Migrations**: Drizzle Kit for database schema migrations
- **Session Storage**: PostgreSQL table for session persistence

## Authentication and Authorization
- **Provider**: Replit Auth using OpenID Connect protocol
- **Session Management**: Server-side sessions with secure HTTP-only cookies
- **User Model**: Flexible user schema supporting profile information and authentication claims
- **Route Protection**: Middleware-based authentication checks for API endpoints

## External Dependencies

### Core Infrastructure
- **Database**: Neon PostgreSQL serverless database
- **Authentication**: Replit Auth OpenID Connect service
- **AI Services**: OpenAI API for intelligent task generation and chat assistance

### Development and Build Tools
- **Package Manager**: npm with lockfile for consistent dependencies
- **Build System**: Vite for fast development and optimized production builds
- **TypeScript**: Full type safety across frontend, backend, and shared schemas
- **Code Quality**: ESLint configuration through Vite ecosystem

### UI and Styling
- **Component Library**: Radix UI primitives for accessible base components
- **Styling Framework**: Tailwind CSS with custom configuration
- **Icons**: Lucide React icon library
- **Typography**: Inter font family via Google Fonts

### Data Management
- **Query Management**: TanStack Query for server state synchronization
- **Form Validation**: Zod for runtime type validation and schema definition
- **Date Handling**: date-fns for date manipulation and formatting

### Backend Services
- **WebSocket Support**: ws library for Neon database connections
- **Session Store**: connect-pg-simple for PostgreSQL session storage
- **Development Tools**: tsx for TypeScript execution in development
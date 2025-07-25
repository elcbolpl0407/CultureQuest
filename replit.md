# CulturalQuest - Replit Project Guide

## Overview

CulturalQuest is an interactive cultural education game built as a full-stack web application. Players explore different cultures through challenges, sounds, and visual experiences while tracking their progress across various regions. The application features a gamified learning experience with audio visualization, procedural content generation, and real-time progress tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack Query for server state, React hooks for local state
- **Build Tool**: Vite for development and bundling

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Pattern**: RESTful API with structured route handlers
- **Development**: Hot reload with Vite middleware integration

### Database Layer
- **ORM**: Drizzle ORM for type-safe database operations
- **Database**: PostgreSQL (configured for Neon serverless)
- **Schema Management**: Drizzle Kit for migrations and schema updates
- **Connection**: @neondatabase/serverless for serverless PostgreSQL connections

## Key Components

### Game Engine
- **Challenge System**: Dynamic cultural challenges with multiple choice questions
- **Progress Tracking**: Player statistics including score, level, and cultures unlocked
- **Audio System**: Web Audio API integration for sound effects and cultural audio content
- **Visual Effects**: Custom audio visualizer with floating cultural patterns

### Data Models
- **Users**: Player profiles with authentication and progress metrics
- **Cultural Challenges**: Questions with categories, regions, and difficulty levels
- **Cultural Regions**: Geographic areas with unlock status and completion tracking
- **Cultural Sounds**: Audio content with waveform data for visualization
- **Player Progress**: Individual challenge completion and scoring records

### UI Architecture
- **Component Library**: Comprehensive set of reusable UI components
- **Responsive Design**: Mobile-first approach with desktop enhancements
- **Accessibility**: ARIA labels and keyboard navigation support
- **Theme System**: CSS custom properties for consistent styling

## Data Flow

1. **Game Initialization**: Client fetches user profile and available challenges
2. **Challenge Flow**: Random challenge selection → user interaction → answer validation → progress update
3. **Audio Integration**: Sound loading → Web Audio API processing → visual representation
4. **Progress Sync**: Real-time updates to player statistics and region unlock status
5. **Content Generation**: Procedural challenge creation based on cultural categories

## External Dependencies

### Core Libraries
- **React Ecosystem**: React DOM, React Query for data fetching
- **UI Framework**: Radix UI primitives for accessibility-compliant components
- **Database**: Drizzle ORM with PostgreSQL adapter
- **Validation**: Zod for runtime type checking and schema validation
- **Styling**: Tailwind CSS with class variance authority for component variants

### Development Tools
- **TypeScript**: Full type safety across frontend and backend
- **Vite**: Development server with HMR and optimized builds
- **ESBuild**: Fast bundling for production builds
- **PostCSS**: CSS processing with Tailwind integration

### Audio/Visual
- **Web Audio API**: Native browser audio processing
- **Canvas API**: Custom visualizations and cultural pattern rendering
- **Date-fns**: Time formatting and manipulation

## Deployment Strategy

### Build Process
- **Frontend**: Vite builds to `dist/public` directory
- **Backend**: ESBuild bundles server code to `dist/index.js`
- **Static Assets**: Served directly by Express in production

### Environment Configuration
- **Development**: Vite dev server with Express API proxy
- **Production**: Single Express server serving both API and static files
- **Database**: Environment variable configuration for connection strings

### Scalability Considerations
- **Database**: Serverless PostgreSQL for automatic scaling
- **Memory Storage**: In-memory fallback for development and testing
- **Session Management**: PostgreSQL session store for production persistence
- **Asset Optimization**: Vite handles code splitting and asset optimization

### Security Features
- **Input Validation**: Zod schemas for all API endpoints
- **Error Handling**: Centralized error middleware with status codes
- **CORS**: Configured for cross-origin requests in development
- **Session Security**: Secure session handling with PostgreSQL storage
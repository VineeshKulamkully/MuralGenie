# AI Art Generator - Artisan

## Overview

Artisan is an AI-powered art generation platform that specializes in creating custom mural paintings and dot mandala artwork. The application allows users to generate artwork through text prompts, visualize how the art would look in their rooms by uploading photos, and purchase high-resolution downloads. The platform features a freemium model with watermarked previews for free users and premium high-resolution downloads for purchase.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
**React SPA with TypeScript**: Built using React 18 with TypeScript for type safety and modern development practices. The application uses Vite as the build tool for fast development and optimized production builds.

**Component Architecture**: Modular component system using shadcn/ui for consistent design patterns. Components are organized into feature-specific modules (art generation, gallery, profile) with reusable UI components in a shared component library.

**State Management**: Uses React's built-in state management with hooks, supplemented by TanStack Query for server state management, API caching, and data synchronization.

**Routing**: Client-side routing implemented with Wouter for lightweight navigation between the three main sections: Generate, Gallery, and Profile.

**Responsive Design**: Mobile-first approach with Tailwind CSS, featuring adaptive navigation (header + tabs on mobile, traditional navigation on desktop) and responsive layout grids.

### Backend Architecture
**Express.js API Server**: Node.js backend using Express with TypeScript for API endpoints. The server follows RESTful conventions with `/api` prefixed routes.

**Session-based Architecture**: Currently implements in-memory storage with plans for database integration. The storage interface is abstracted to allow easy switching between memory and database implementations.

**Middleware Pipeline**: Request logging, JSON parsing, error handling, and CORS configuration. Development includes Vite integration for hot module replacement.

### Styling and Design System
**Tailwind CSS Framework**: Utility-first CSS with custom design tokens for consistent spacing, colors, and typography. The design system supports both light and dark themes with CSS custom properties.

**Design Tokens**: Purple-based color palette (270° hue) with sophisticated gradients, clean typography using Inter and Playfair Display fonts, and consistent spacing using Tailwind's 4-point grid system.

**Component Variants**: shadcn/ui component library provides consistent interaction patterns with hover states, focus management, and accessibility features built-in.

### Data Layer
**Drizzle ORM**: Type-safe database operations with PostgreSQL as the target database. Schema definitions are shared between client and server for consistent typing.

**Shared Types**: Common TypeScript interfaces and schemas located in the `/shared` directory, ensuring type consistency across the full stack.

**File Storage**: Static assets and generated images are served through the Express server with plans for CDN integration for production artwork delivery.

### Authentication and User Management
**Basic User Schema**: PostgreSQL-based user management with username/password authentication. The system is designed to be extended with additional authentication providers.

**Session Management**: Express sessions with potential for Redis backing in production environments.

### Art Generation Workflow
**Two-Phase Generation**: First generates the artwork based on user prompts and style selection (mural vs mandala), then optionally creates room visualizations when users upload room photos.

**Tag Enhancement**: Users can add mood, temperature, and style tags to enhance their prompts, which are automatically incorporated into the generation request.

**Preview System**: Generates low-resolution watermarked previews for free users, with high-resolution downloads available for purchase.

## External Dependencies

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for responsive design and theming
- **shadcn/ui**: Component library built on Radix UI primitives for accessibility and consistent interactions
- **Radix UI**: Headless component primitives providing accessibility features and keyboard navigation
- **Lucide React**: Icon library for consistent iconography throughout the application

### Database and ORM
- **Drizzle ORM**: Type-safe ORM for PostgreSQL database operations and migrations
- **@neondatabase/serverless**: Serverless PostgreSQL driver for database connectivity
- **PostgreSQL**: Primary database for user data, artwork metadata, and transaction records

### Payment Processing
- **Stripe**: Payment processing for artwork purchases, including React components for checkout flows
- **@stripe/stripe-js** and **@stripe/react-stripe-js**: Frontend Stripe integration for secure payment handling

### Development and Build Tools
- **Vite**: Fast build tool and development server with hot module replacement
- **TypeScript**: Type safety across the entire application stack
- **ESBuild**: Fast JavaScript bundler for production builds

### Data Fetching and State Management
- **TanStack Query**: Server state management, caching, and background updates for API data
- **React Hook Form**: Form management with validation and error handling
- **Zod**: Runtime type validation for API requests and form data

### Session and Security
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **Express**: Web framework for API routes and middleware

### Fonts and Assets
- **Google Fonts**: Inter for body text and Playfair Display for artistic headers
- **Custom Assets**: Generated artwork examples and UI imagery stored in attached_assets directory
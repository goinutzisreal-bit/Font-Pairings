# FontPairer - Typography Combination Generator

## Overview

FontPairer is a web application that helps users discover and generate beautiful typography combinations using AI-powered font pairing. The application provides a curated collection of font pairings with real-time preview capabilities, allowing users to see how different font combinations work together for headings, subheadings, and body text. Built as a full-stack application, it features a React frontend with a modern dark theme and an Express backend serving font pairing data.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript using Vite as the build tool
- **UI Framework**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with a dark theme design system and custom CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for lightweight client-side routing
- **Font Integration**: Google Fonts with preconnect optimization and custom font classes

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful API with endpoints for font pairing operations
- **Data Storage**: In-memory storage implementation with interface for future database integration
- **Development Setup**: Hot-reload development server with Vite integration for full-stack development

### Database Schema
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Tables**: 
  - `font_pairings`: Stores font combinations with JSON fields for heading, subheading, and body fonts
  - `users`: Basic user authentication structure (currently unused)
- **Data Types**: UUID primary keys, JSON fields for complex font metadata, text fields for descriptions

### Component Structure
- **Layout Components**: Header, Footer, and main page layout
- **Feature Components**: Typography preview, font suggestions grid, controls section
- **UI Components**: Complete Shadcn/ui component library with custom theming
- **Font Mapping**: Custom font class mapping system for Google Fonts integration

### External Dependencies
- **UI Libraries**: Radix UI primitives for accessible components
- **Styling**: Tailwind CSS for utility-first styling with PostCSS processing
- **Database**: Neon Database serverless PostgreSQL (configured but using in-memory storage)
- **Fonts**: Google Fonts API for font loading and display
- **Development**: Replit-specific plugins for development environment integration
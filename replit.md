# Overview

Green Eye Cube is a Smart Agriculture Dashboard that provides real-time monitoring and analytics for agricultural operations. The application integrates with IoT sensors (via ThingSpeak), weather data (OpenWeatherMap), and plant disease detection (Plant.ID API) to deliver comprehensive farm management insights. Key features include live sensor data visualization, NDVI analysis for crop health monitoring, weather forecasting with rain alerts, pest risk assessment, plant disease detection, and intelligent crop recommendations based on machine learning analysis of 2200+ crop records.

## Recent Updates (January 2025)
- Enhanced crop recommendation system with CSV dataset analysis (2200+ records)
- Implemented animated home page with navigation cards for each feature
- Added smooth section navigation and improved user experience
- Integrated smart crop matching algorithm using similarity scoring
- Updated UI consistency between home and dashboard pages

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with React and TypeScript using Vite as the build tool. The architecture follows a component-based design pattern with:

- **UI Framework**: Radix UI components with Tailwind CSS for styling and Framer Motion for animations
- **State Management**: TanStack Query (React Query) for server state management and data caching
- **Routing**: Wouter for lightweight client-side routing with smooth section navigation
- **Charts**: Recharts library for data visualization and Canvas API for NDVI heatmap generation
- **Form Handling**: React Hook Form with Zod validation schemas

The component architecture is organized into reusable UI components, feature-specific components (sensor cards, weather displays, etc.), and page-level components. The design system uses a consistent color palette optimized for agricultural applications.

### Page Structure
- **Home Page**: Animated landing page with feature navigation cards
- **Dashboard**: Comprehensive monitoring interface with sectioned components
- **Navigation**: Smooth scrolling to specific sections via anchor links

## Backend Architecture
The server is built with Express.js and TypeScript, following a service-oriented architecture:

- **API Layer**: RESTful endpoints for sensor data, weather information, and plant analysis
- **Service Layer**: Dedicated services for external API integrations (ThingSpeak, OpenWeatherMap, Plant.ID, EmailJS)
- **Storage Layer**: In-memory storage implementation with interface-based design for easy database migration
- **Middleware**: Custom logging, error handling, and file upload processing

## Data Storage Solutions
The application currently uses in-memory storage for user data with a well-defined interface that supports future migration to persistent databases. The storage interface includes methods for user management and CRUD operations. Database schema is defined using Drizzle ORM with PostgreSQL dialect, ready for production deployment.

### Crop Recommendation Data
- Integrated CSV dataset with 2200+ crop records (rice, maize, etc.)
- Machine learning-based similarity scoring for environmental parameter matching
- Smart recommendation engine with temperature, humidity, pH, and rainfall analysis

## Authentication and Authorization
Basic user management structure is in place with schema definitions for users including username and password fields. The system is designed to accommodate session-based authentication and authorization mechanisms.

## External Dependencies

### Third-Party APIs
- **ThingSpeak**: Real-time sensor data collection (Channel ID: 3028530) for angle, VOC levels, soil moisture, and light values
- **OpenWeatherMap**: Weather data and forecasting with rain prediction capabilities
- **Plant.ID**: AI-powered plant disease detection and analysis from uploaded images
- **EmailJS**: Automated email notifications for rain alerts and system notifications

### Key Libraries and Services
- **Neon Database**: Serverless PostgreSQL database integration ready for production
- **Drizzle ORM**: Type-safe database operations with schema management
- **Multer**: File upload handling for plant disease image analysis
- **Axios**: HTTP client for external API communications
- **Zod**: Runtime type validation and schema definition

### Development and Build Tools
- **Vite**: Fast build tool and development server with hot module replacement
- **ESBuild**: Fast JavaScript bundler for production builds
- **TypeScript**: Type safety and enhanced developer experience
- **Tailwind CSS**: Utility-first CSS framework with custom agricultural color palette
- **PostCSS**: CSS processing and optimization

The application is designed for deployment on Replit with specific configurations for the development environment, including runtime error overlays and cartographer integration for enhanced debugging.
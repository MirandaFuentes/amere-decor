# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Amaré Decor is a Next.js 16 event decoration management system with Spanish localization (Mexican locale). The app manages clients, products, events, and finances for an event decoration business.

**Tech Stack:**
- Next.js 16.2.5 with App Router (React 19)
- TypeScript with strict mode
- Tailwind CSS v4
- Client-side state management via React Context
- localStorage for data persistence
- Cookie-based authentication with middleware

## Development Commands

```bash
npm run dev          # Start development server (http://localhost:3000)
npm run build        # Build for production
npm start           # Start production server
npm run lint        # Run ESLint
```

## Architecture

### State Management Pattern
The app uses a dual-context architecture:
- **AppContext** (`lib/context/AppContext.tsx`): Manages all business data (clients, products, events, finances) with CRUD operations and computed metrics
- **AuthContext** (`lib/context/AuthContext.tsx`): Manages user authentication and role-based access (admin/editor)

All state persists to localStorage automatically. Mock data initializes on first load via `lib/data/mockData.ts`.

### Authentication Flow
- Middleware (`middleware.ts`) protects all routes except `/login`
- Auth uses simple hardcoded users stored in `AuthContext.tsx` (for development)
- Cookie-based session management with localStorage backup
- Two roles: `admin` (full access) and `editor` (limited operations)

### Data Model Key Relationships
- **Events** link to **Clients** via `clientId`
- **Events** contain multiple **EventItems** referencing **Products**
- **Income** records link to **Events** via `eventId`
- **Expenses** are standalone records
- Product categories: Mesas, Sillas, Decoración, Iluminación, Textiles, Otros
- Event types: Boda, Cumpleaños, Corporativo, Aniversario, Otros

### Component Structure
```
app/
├── layout.tsx          # Root layout with providers and fonts
├── page.tsx            # Dashboard with metrics and alerts
├── login/page.tsx      # Authentication page
├── clientes/           # Client management
├── eventos/            # Event management  
├── inventario/         # Product inventory
├── finanzas/           # Income/expense tracking
└── reportes/           # Reports and analytics

components/
├── layout/             # Navbar, Sidebar
├── dashboard/          # Dashboard widgets
├── shared/             # Reusable components (DataTable, modals)
└── [feature]/          # Feature-specific components
```

### Styling Conventions
- Uses Tailwind CSS v4 with custom color variables
- Two font families: Playfair Display (headings) and Inter (body)
- Responsive design with mobile-first approach
- Custom status colors via `getStatusColor()` utility
- Mexican Peso currency formatting via `formatCurrency()`

### Key Utilities (lib/utils/formatters.ts)
- `formatCurrency()`: MXN currency formatting
- `formatDate()`: Spanish date formatting  
- `formatPhoneNumber()`: Mexican phone number format
- `getStatusColor()`: Status badge colors
- `getInitials()`: Avatar initials from names

## Important Notes

### Next.js Version Considerations
This project uses Next.js 16+ which has breaking changes from earlier versions. Always check `node_modules/next/dist/docs/` for current APIs before writing code.

### Data Persistence
- All data operations go through context methods (never direct localStorage access)
- Mock data only initializes if localStorage is empty
- Changes persist across browser sessions automatically

### Localization
- All UI text is in Spanish
- Dates/times use Mexican locale (es-MX)
- Currency formatted as Mexican Pesos (MXN)

### Authentication Credentials
Development users are defined in `AuthContext.tsx`:
- Admin: amare.2520mp@gmail.com / MeliAlly_2520#
- Editor: ampr0707@gmail.com / 12345678

### Code Organization
- Feature-based component organization
- Shared components in `components/shared/`
- All business logic in context providers
- Utility functions for formatting and calculations
- TypeScript interfaces defined in context files
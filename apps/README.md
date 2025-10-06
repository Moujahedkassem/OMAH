# Client Platform - Services-Focused Structure

This repository contains a streamlined platform focused on providing AI and business services to clients.

## Project Structure

```
apps/
├── services/          # Services project - Company service offerings
│   ├── components/    # Service-specific components
│   ├── pages/         # Service pages
│   ├── services/      # Service APIs and business logic
│   ├── types/         # Service-specific types
│   └── App.tsx        # Services app routing
│
├── shared/            # Shared components and utilities
│   ├── components/    # Shared UI components
│   ├── contexts/      # Shared React contexts
│   ├── lib/           # Shared libraries and configurations
│   └── utils/         # Shared utility functions
│
├── main/              # Main app - Landing page and routing
│   ├── components/    # Main app components (Hero, Header, Footer)
│   ├── pages/         # Main app pages (Home, etc.)
│   └── App.tsx        # Main app routing
│
└── package.json       # Root package.json for workspace management
```

## Projects Overview

### 🛠️ Services Project (`/services`)
- **Purpose**: Showcases company services and offerings
- **Routes**: `/services`
- **Components**: Service cards, service descriptions
- **Features**: Service catalog, pricing information, contact forms

### 🏠 Main App (`/main`)
- **Purpose**: Landing page and main navigation
- **Routes**: `/` (home page)
- **Components**: Hero section, header, footer
- **Features**: Main landing page, navigation between sections

### 🔧 Shared (`/shared`)
- **Purpose**: Common components and utilities used across projects
- **Contents**: UI components, contexts, utilities, configurations
- **Features**: Reusable components, shared state management

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn

### Installation
```bash
# Install dependencies for all projects
npm install

# Or install for specific project
npm install --workspace=services
```

### Development
```bash
# Run all projects in development mode
npm run dev

# Run specific project
npm run dev:services
npm run dev:main
```

### Building
```bash
# Build all projects
npm run build

# Build specific project
npm run build:services
npm run build:main
```

## Project Communication

The projects communicate through:
- **Shared Components**: Common UI components in `/shared/components`
- **Shared Contexts**: Authentication and state management
- **Shared Utilities**: Common functions and helpers
- **Routing**: Main app handles routing between projects

## Benefits of This Structure

1. **Separation of Concerns**: Each project has its own domain
2. **Independent Development**: Teams can work on different projects
3. **Scalability**: Easy to add new projects or modify existing ones
4. **Code Reusability**: Shared components reduce duplication
5. **Maintainability**: Easier to maintain and debug specific features

## Adding New Projects

To add a new project:
1. Create new directory under `apps/`
2. Add `package.json` with project-specific dependencies
3. Update root `package.json` workspaces
4. Add routing in main `App.tsx`
5. Update this README

## Deployment

Each project can be deployed independently or as a monorepo depending on your deployment strategy.
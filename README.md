# Mantine Admin - Static React Application

A modern admin dashboard built with React, Vite, Mantine v8, React Router v7, and Zustand in a Bun monorepo structure.

## 🚀 Features

- **Modern Stack**: React 19, Vite 7, React Router v7, Mantine v8, Zustand
- **Monorepo Structure**: Organized with apps/web-ui and packages/shared-ui
- **Static Build**: Fully client-side application with static file generation
- **State Management**: Zustand stores for sidebar, theme, and application state
- **Responsive Design**: Mobile-first responsive design with Mantine components
- **Theme Support**: Dark/light mode toggle with persistent storage
- **RTL Support**: Right-to-left text direction support

## 📁 Project Structure

```
├── apps/
│   └── web-ui/                 # Main React application
│       ├── src/
│       │   ├── components/     # App-specific components
│       │   ├── layouts/        # Layout components
│       │   ├── pages/          # Page components
│       │   ├── services/       # Data fetching services
│       │   └── config/         # App configuration
│       ├── public/             # Static assets
│       └── package.json
├── packages/
│   └── shared-ui/              # Reusable UI components
│       ├── src/
│       │   ├── components/     # Shared components
│       │   ├── stores/         # Zustand stores
│       │   ├── styles/         # Theme configuration
│       │   └── types/          # TypeScript types
│       └── package.json
└── package.json                # Root workspace configuration
```

## 🛠️ Development

### Prerequisites

- [Bun](https://bun.sh/) (latest version)
- Node.js 18+ (for compatibility)

### Installation

```bash
# Install dependencies
bun install
```

### Development Server

```bash
# Start development server
bun dev

# Or specifically for web-ui
bun dev --filter=apps/web-ui
```

The application will be available at `http://localhost:3000`.

### Building

```bash
# Build for production
bun build

# Or specifically for web-ui
bun vite build --filter=apps/web-ui
```

### Preview

```bash
# Preview production build
bun preview

# Or specifically for web-ui
bun vite preview --filter=apps/web-ui
```

## 🧭 Routing

The application uses React Router v7 with the following routes:

- `/` - Landing page
- `/dashboard` - Dashboard layout with nested routes:
  - `/dashboard` - Main dashboard
  - `/dashboard/table` - Data tables
  - `/dashboard/form` - Forms
  - `/dashboard/chart` - Charts
  - `/dashboard/settings` - Settings
- `/login` - Login page
- `/register` - Registration page

## 🎨 Theming

The application supports:

- **Color Schemes**: Light and dark modes
- **Text Direction**: LTR and RTL support
- **Custom Theme**: Mantine v8 theme configuration
- **Persistent Storage**: Theme preferences saved to localStorage

## 📊 State Management

Zustand stores are used for:

- **Sidebar State**: Toggle sidebar visibility
- **Theme State**: Color scheme and text direction
- **Persistent Storage**: Automatic persistence with localStorage

## 🔧 Available Scripts

```bash
# Development
bun dev                    # Start development server
bun build                  # Build for production
bun preview               # Preview production build

# Code Quality
bun lint                  # Run linter
bun type-check           # Run TypeScript checks
bun format               # Format code
```

## 📦 Dependencies

### Core Dependencies
- React 19.x
- Vite 7.x
- React Router v7.x
- Mantine v8.x
- Zustand 5.x
- React Query (TanStack Query)

### Development Tools
- TypeScript
- Biome (linting/formatting)
- Bun (package manager & runtime)

## 🚀 Deployment

The application builds to static files in the `apps/web-ui/dist` directory. These files can be deployed to any static hosting service:

1. Run `bun build`
2. Deploy the contents of `apps/web-ui/dist/`

## 🔄 Migration from Next.js

This application was migrated from Next.js to a static React application:

- **Routing**: Next.js App Router → React Router v7
- **Links**: `next/link` → `react-router-dom` Link
- **Data Fetching**: Server-side → Client-side with React Query
- **State Management**: React Context → Zustand stores
- **Build System**: Next.js → Vite

## 📝 License

MIT License - see LICENSE file for details.

## 👨‍💻 Development

Created by [@akhilshastri](https://github.com/akhilshastri)

---

For more information about the components and architecture, see the individual package documentation in `packages/shared-ui`.

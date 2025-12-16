# Default Nginx Landing Page

A beautiful animated landing page built with Next.js, React Three Fiber, and Tailwind CSS.

## Features

- Animated shader-based background effects
- Mesh gradient animations
- Dot orbit animations
- Modern, minimalist design
- TypeScript support
- Tailwind CSS styling

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm, yarn, or pnpm package manager

### Installation

1. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

2. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

- `/app` - Next.js app directory with pages and layouts
- `/components/ui` - Reusable UI components including shader effects
- `/app/globals.css` - Global styles with Tailwind CSS configuration

## Components

### Background Paper Shaders
Custom shader components for advanced visual effects:
- `ShaderPlane` - Animated shader plane with customizable colors
- `EnergyRing` - Rotating energy ring effect

### Mesh Gradient
Animated mesh gradient background component with customizable colors and speed.

### Dot Orbit
Animated dot orbit pattern with customizable colors, speed, and intensity.

## Building for Production

```bash
npm run build
npm start
```

## shadcn/ui Setup

This project is configured for shadcn/ui. To add more components:

```bash
npx shadcn@latest add [component-name]
```

Components will be added to `/components/ui` directory.


# Setup Instructions

## Initial Setup

This project requires Node.js 18+ and a package manager (npm, yarn, or pnpm).

### 1. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

This will install:
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS 4
- Three.js and React Three Fiber for 3D graphics
- All other required dependencies

### 2. Run Development Server

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to view the landing page.

## Project Structure

- `/app` - Next.js App Router directory
  - `page.tsx` - Main landing page
  - `layout.tsx` - Root layout
  - `globals.css` - Global styles with Tailwind CSS 4 configuration
- `/components/ui` - UI components
  - `background-paper-shaders.tsx` - Custom shader components (ShaderPlane, EnergyRing)
  - `mesh-gradient.tsx` - MeshGradient component
  - `dot-orbit.tsx` - DotOrbit component
  - `demo.tsx` - Main demo component

## shadcn/ui Configuration

This project is configured for shadcn/ui with:
- Components directory: `/components/ui`
- TypeScript support
- Tailwind CSS 4 with CSS variables
- React Server Components enabled

To add more shadcn components:
```bash
npx shadcn@latest add [component-name]
```

## Important Notes

### Tailwind CSS 4
This project uses Tailwind CSS 4, which uses a different configuration approach:
- Theme configuration is done in CSS using `@theme inline`
- The `tailwind.config.ts` file is minimal and mainly for content paths
- CSS variables are defined in `globals.css`

### Component Path
The default path for components is `/components/ui` as required by shadcn/ui. This is important because:
- shadcn/ui expects components in this location
- It maintains consistency with shadcn/ui conventions
- It allows easy component management and updates

### Missing Dependencies Note
If you encounter issues with `tw-animate-css`, you may need to:
1. Install it separately: `npm install tw-animate-css`
2. Or remove the import from `globals.css` if not needed

## Building for Production

```bash
npm run build
npm start
```

The built files will be in the `.next` directory and can be served by nginx.


# Crates.live - React Port

A React port of [crates.live](https://crates.live), a Rust crate dependency visualizer. This version uses React 19, TypeScript, Vite, and Tailwind CSS v4.

## Features

- **Crate Search**: Autocomplete search powered by the crates.io API
- **Version Selection**: Choose specific versions of any crate
- **Dependency Visualization**: Interactive SVG-based dependency graph
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modals**: About, Terms, Privacy Policy, and Help dialogs

## Prerequisites

- Node.js 18+ (recommended: Node.js 20+)
- npm 9+ or yarn

## Quick Start

```bash
# Clone and navigate to the project
cd crates-live-react

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at http://localhost:5173

## Available Scripts

### Development

```bash
npm run dev
```

Starts the Vite development server with hot module replacement (HMR). Changes to source files will automatically reload in the browser.

### Build

```bash
npm run build
```

Creates an optimized production build in the `dist/` directory. This runs TypeScript compilation followed by Vite's build process.

### Preview Production Build

```bash
npm run preview
```

Serves the production build locally for testing. Useful to verify the build before deployment.

```bash
# Preview on a specific port
npm run preview -- --port 3002
```

### Lint

```bash
npm run lint
```

Runs ESLint to check for code quality issues.

## Project Structure

```
crates-live-react/
├── public/
│   └── images/
│       ├── logo.svg           # Light mode logo
│       └── logo-dark.svg      # Dark mode logo
├── src/
│   ├── components/
│   │   ├── Footer.tsx         # Bottom navigation bar
│   │   ├── Graph.tsx          # Dependency visualization
│   │   ├── Header.tsx         # Top navigation bar
│   │   ├── LoadingScreen.tsx  # Loading animation overlay
│   │   ├── Modal.tsx          # Modal dialogs
│   │   └── SearchBox.tsx      # Crate search with autocomplete
│   ├── App.tsx                # Main application component
│   ├── index.css              # Tailwind CSS + custom styles
│   └── main.tsx               # Application entry point
├── index.html                 # HTML template
├── package.json
├── tsconfig.json              # TypeScript configuration
├── vite.config.ts             # Vite configuration
└── README.md
```

## Usage

### Searching for Crates

1. Type a crate name in the search box (e.g., "serde", "tokio", "rand")
2. Select a crate from the autocomplete suggestions
3. Choose a version from the dropdown (defaults to latest)
4. Click "Visualize" to see the dependency graph

### Navigating the Graph

- **Pan**: Click and drag on the graph area
- **Zoom**: Use the +/- buttons or scroll wheel
- **Reset**: Click the reset button to return to default view
- **Explore**: Click on dependency nodes to navigate to that crate

### Direct URL Access

You can access crates directly via URL:

- `http://localhost:5173/serde` - Latest version of serde
- `http://localhost:5173/tokio/1.0.0` - Specific version of tokio

## Configuration

### Environment Variables

No environment variables are required. The app connects directly to the public crates.io API.

### Vite Configuration

The Vite config (`vite.config.ts`) includes:
- React plugin for JSX transformation
- Tailwind CSS v4 plugin for styling

### Tailwind CSS

This project uses Tailwind CSS v4 with the new `@import "tailwindcss"` syntax. Custom styles are defined in `src/index.css`.

## Technology Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 19.1.0 | UI framework |
| TypeScript | 5.7.3 | Type safety |
| Vite | 7.3.1 | Build tool & dev server |
| Tailwind CSS | 4.1.18 | Styling |
| React Autosuggest | 10.1.0 | Search autocomplete |
| React Router DOM | 7.6.1 | Client-side routing |

## API Integration

The app uses the public crates.io API:

- **Search**: `https://crates.io/api/v1/crates?q={query}`
- **Versions**: `https://crates.io/api/v1/crates/{name}/versions`
- **Dependencies**: `https://crates.io/api/v1/crates/{name}/{version}/dependencies`

No API key is required. Please be mindful of rate limits.

## Deployment

### Static Hosting (Recommended)

Build and deploy the `dist/` folder to any static hosting service:

```bash
npm run build
```

Compatible with:
- GitHub Pages
- Netlify
- Vercel
- Cloudflare Pages
- AWS S3 + CloudFront

### Docker

```dockerfile
FROM node:20-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:

```bash
docker build -t crates-live .
docker run -p 8080:80 crates-live
```

## Testing

### Screenshot Tests

The project includes a Python Playwright script for visual regression testing:

```bash
# From the repository root
pip install playwright
python -m playwright install chromium

# Take screenshots
TEST_URL=http://localhost:5173 SCREENSHOT_DIR=screenshots/test python screenshot.py
```

### Playwright Tests

```bash
# From the repository root
npm install
npx playwright test
```

## Troubleshooting

### CORS Issues

The crates.io API supports CORS, so requests should work from any origin. If you encounter issues, ensure you're not using a proxy that strips CORS headers.

### Build Failures

If TypeScript compilation fails:

```bash
# Check for type errors
npx tsc --noEmit

# Clear cache and rebuild
rm -rf node_modules dist
npm install
npm run build
```

### Development Server Issues

If the dev server won't start:

```bash
# Check if port is in use
lsof -i :5173

# Use a different port
npm run dev -- --port 3000
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and build
5. Submit a pull request

## License

This project is a port of crates.live. See the original repository for license information.

## Credits

- Original site: [crates.live](https://crates.live)
- Crate data: [crates.io](https://crates.io)
- Icons: Custom SVG logos

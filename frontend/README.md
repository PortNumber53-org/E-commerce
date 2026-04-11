# E-commerce Frontend

This is a React + Vite application configured for deployment on Cloudflare Pages.

## Features

- **React 19** - Modern React with latest features
- **Vite** - Fast development and optimized builds
- **Cloudflare Pages** - Edge deployment with global CDN

## Getting Started

### Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

### Build

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## Deployment to Cloudflare Pages

### Option 1: Using Wrangler CLI

1. Install Wrangler (if not already installed):
```bash
npm install -g wrangler
```

2. Login to Cloudflare:
```bash
wrangler login
```

3. Deploy:
```bash
npm run build
wrangler pages deploy dist --project-name=e-commerce-frontend
```

### Option 2: Git Integration (Recommended)

Connect your repository to Cloudflare Pages:

1. Push your code to GitHub/GitLab
2. In the Cloudflare dashboard, go to **Pages**
3. Click **Create a project**
4. Connect your Git repository
5. Configure build settings:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Root directory:** `frontend` (if monorepo)

Cloudflare will automatically deploy on every push to your main branch.

## Project Structure

```
frontend/
├── src/
│   ├── assets/       # Static assets (images, fonts)
│   ├── components/   # React components
│   ├── App.jsx       # Main application component
│   └── main.jsx      # Application entry point
├── dist/             # Production build output
├── public/           # Static files copied to dist
├── index.html        # HTML entry point
├── vite.config.js    # Vite configuration
└── wrangler.toml     # Cloudflare configuration
```

## Environment Variables

Create a `.env` file for local development:

```
VITE_API_URL=https://your-api.workers.dev
```

> Note: Vite requires environment variables accessed in the browser to be prefixed with `VITE_`.

## Documentation

- [Vite Documentation](https://vite.dev/)
- [React Documentation](https://react.dev/)
- [Cloudflare Pages Documentation](https://developers.cloudflare.com/pages/)
- [Wrangler CLI Documentation](https://developers.cloudflare.com/workers/wrangler/)

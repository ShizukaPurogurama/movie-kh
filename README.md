# MSK-Star (Movie & Series Streaming Template)

A reusable, modern, and high-performance movie and series streaming web application template. Built with React, Vite, Tailwind CSS, and Firebase.

Originally based on a specific anime streaming site, this project has been refactored into a flexible template that allows you to launch your own streaming platform with minimal effort. All hardcoded terminology and branding have been abstracted into a centralized configuration file.

## Features

- **Centralized Configuration:** Easily rebrand your site (name, descriptions, URLs, terminology) by editing a single file (`src/config/site.ts`).
- **Dynamic Theming:** Custom Tailwind CSS brand colors (`brand-*`) make it easy to adapt the UI to your color palette without rewriting utility classes throughout the codebase.
- **Optimized Performance:** Features request deduplication for Firebase database calls to prevent redundant network requests and improve initial page load speed.
- **Progressive Web App (PWA):** Built-in PWA support with an install prompt, offline fallback pages, and caching via Service Workers.
- **SEO & Discovery:** Automated `sitemap.xml` and `robots.txt` generation at build time for dynamic content pages.
- **Fully Responsive:** Beautifully responsive UI adapted for mobile, tablet, and desktop viewing.

## Getting Started

### Prerequisites

- Node.js (v16+)
- A Firebase project (for data storage)

### Installation

1. **Clone the repository and install dependencies:**
   ```bash
   git clone <your-repo-url>
   cd msk-star
   npm install
   ```

2. **Configure Environment Variables:**
   Copy the example environment file and fill in your Firebase credentials.
   ```bash
   cp .env.example .env.local
   ```

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

## Customization

### Rebranding the Site

To rebrand the site to your own name, domain, and terminology:

1. Open `src/config/site.ts`
2. Update the `siteConfig` object:
   ```typescript
   export const siteConfig = {
     name: 'YourSiteName',
     shortName: 'YSN',
     description: 'Watch the best movies...',
     url: 'https://yoursite.com',
     // ... update terminologies, social links, etc.
   };
   ```

### Changing Colors

1. Open `tailwind.config.js`
2. Update the `colors.brand` object to reflect your primary, secondary, and accent colors.

### Updating Assets

Replace the default branding assets in the `public/` directory:
- `logo.png`
- Any placeholder manifest icons.

## Build for Production

To build the site for production and generate the sitemap:

```bash
npm run build
```

This will output the optimized files and dynamic SEO assets into the `dist/` directory.

## Deployment

The project includes a `wrangler.jsonc` file and is fully compatible with Cloudflare Pages, Vercel, Netlify, or any other static site hosting provider.

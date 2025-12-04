## Shree Financial Services Advisory

A marketing site for Shree Financial Services Advisory built with Next.js and Tailwind CSS. The experience highlights advisory offerings, approach, insights, testimonials, and a clear contact call-to-action.

### Tech Stack
- Next.js 14 (App Router, TypeScript)
- Tailwind CSS with design tokens and utility-first styling
- Responsive layouts with modern UI patterns optimised for conversion

### Getting Started
Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

The app is available at `http://localhost:3000`.

### Available Scripts
- `npm run dev` – start the development server
- `npm run build` – create a production build
- `npm start` – run the production server
- `npm run lint` – lint the codebase

### Project Structure
```
src/
  app/
    layout.tsx      # Global layout & metadata
    page.tsx        # Landing page content
    globals.css     # Tailwind and global styles
public/             # Static assets
```

### Deployment
Deploy directly to Vercel:

```bash
vercel deploy --prod --yes --token $VERCEL_TOKEN --name agentic-9e147a25
```

After deployment, verify the site is live at `https://agentic-9e147a25.vercel.app`.

# Gurinder Singh — Portfolio

Personal developer and designer portfolio built with **React**, **TypeScript**, and **Vite**.

## Project Structure

```text
├── public/
│   ├── favicon.svg
│   ├── icons/          # Skill & tool icons
│   └── images/         # Profile photo
├── src/
│   ├── components/     # Reusable UI components (Navbar, Footer, Icons, Typewriter)
│   ├── data/           # Single source of truth for portfolio content (portfolio.ts)
│   ├── pages/          # Route pages (Home, About, Skills, Projects, Contact, 404)
│   ├── styles/         # Design tokens, global styles, and component styles
│   ├── App.tsx         # App shell and routing
│   └── main.tsx        # Entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Scripts

```bash
npm install     # Install dependencies
npm run dev     # Start local development server
npm run build   # Type-check and build for production
npm run preview # Preview the production build locally
```

## Customization

Edit [`src/data/portfolio.ts`](src/data/portfolio.ts) to update:
- Your bio, roles, and social links (GitHub, LinkedIn, etc.)
- Skills and tools
- Projects list with live demo and repository URLs
- Optional `formspreeEndpoint` to receive live contact form submissions via email

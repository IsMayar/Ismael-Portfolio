# Portfolio Frontend

React, TypeScript, Tailwind CSS, shadcn/ui-style components, HeroUI, Framer Motion, React Router, and Axios frontend for the Ismael Mayar portfolio.

## Run

Install dependencies:

```bash
npm.cmd install
```

Start development server:

```bash
npm.cmd run dev
```

Build:

```bash
npm.cmd run build
```

## Backend API

API calls are routed through the configured backend origin plus `/api`.

```text
${VITE_API_BASE_URL}/api/contact
```

Development environment:

```bash
VITE_API_BASE_URL=http://localhost:8080
```

Production environment:

```bash
VITE_API_BASE_URL=https://ismael-portfolio-6yqz.onrender.com
```

## Admin Dashboard

Routes:

```text
/admin/login
/admin/dashboard
/admin/messages
```

Default credentials:

```text
Email: admin@ismaelmayar.com
Password: Admin@12345
```

JWTs are stored in `localStorage` and attached to protected API requests with the Axios interceptor in `src/services/api.ts`.

## Customize

- Projects: `src/data/projects.ts`
- Skills: `src/data/skills.ts`
- Services: `src/data/services.ts`
- Journey timeline: `src/data/journey.ts`
- Resume file: `public/Ismael-Mayar-Resume.pdf`
- Social links: `src/data/navigation.ts`

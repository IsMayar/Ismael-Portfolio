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

The contact form posts to:

```text
http://localhost:8080/api/contact
```

Optional `.env` override:

```bash
VITE_API_BASE_URL=http://localhost:8080/api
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

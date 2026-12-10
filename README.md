
# Roof & Detail Services Website

A responsive React + Vite business website for roofing and detailing services.

## Local Setup

```bash
npm install
npm run dev
```

Open the local address printed by Vite, normally `http://localhost:5173`.

## Production Build

```bash
npm run build
npm run preview
```

## Included

- Responsive navigation and mobile menu
- Hero, company purpose, services, projects, and careers sections
- Request-a-quote form with client-side validation
- Job application form with resume file selection
- Navy and safety-orange business theme
- SEO title and description metadata

## Before Launch

Replace the placeholder:

- Company name and contact details
- Logo and official service-area copy
- Service list and project photos
- Careers positions and resume retention policy
- Social profile links
- Privacy and terms content

The quote and careers forms currently show frontend success confirmations. For production email delivery, connect them to a backend API that validates submissions, limits request frequency, stores records and uploads securely, and sends notifications through SMTP or a transactional provider. Keep Gmail credentials and App Passwords in server-side environment variables, never in React source code.

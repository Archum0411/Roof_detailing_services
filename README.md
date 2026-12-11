
# Roofing & Cladding Take-Off Services Website

A responsive React + Vite website for roofing and cladding take-off services.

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
- Dedicated Roofing Take-Offs and Cladding Take-Offs detail pages
- Report scope information and service-specific estimate forms
- Request-a-quote form with client-side validation
- Job application form with resume file selection
- Navy and safety-orange business theme
- SEO title and description metadata

## Before Launch

Replace the placeholder:

- Company name and contact details
- Logo and official service-area copy
- Project photos and verified completed-work details
- Careers positions and resume retention policy
- Social profile links
- Privacy and terms content

The quote and careers forms currently show frontend success confirmations. For production email delivery, connect them to a backend API that validates submissions, limits request frequency, stores records and uploads securely, and sends notifications through SMTP or a transactional provider. Keep Gmail credentials and App Passwords in server-side environment variables, never in React source code.

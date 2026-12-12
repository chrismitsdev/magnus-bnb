# magnus-bnb

Repo of the Magnus BnB website.

**Core project tools:**

- [Next.js](https://nextjs.org/) as the meta-framework of choice
- [Tailwind CSS](https://tailwindcss.com/) for all styling purposes
- [Radix UI](https://www.radix-ui.com/primitives) core building blocks
- [Motion](https://motion.dev/docs/react) powerful animation library for making beautiful animations
- [Leaflet](https://leafletjs.com/) JavaScript library for mobile-friendly interactive maps
- [React Leaflet](https://react-leaflet.js.org/) components for Leaflet maps
- [Lucide](https://lucide.dev/guide/packages/lucide-react) icon library for React applications
- [Valibot](https://valibot.dev/) schema & data validation library
- [Resend](https://resend.com/home) API for sending booking inquiry emails
- [TypeScript](https://www.typescriptlang.org/) for type safety and maintainability

## Contact form

The contact form needs these environment variables (in `.env.local` for development, in Vercel for production):

| Variable             | Example                         | Notes                                  |
| -------------------- | ------------------------------- | -------------------------------------- |
| `RESEND_API_KEY`     | `re_…`                          | Resend API key                         |
| `CONTACT_EMAIL_FROM` | `Magnus BnB <info@example.com>` | Must be on a domain verified in Resend |
| `CONTACT_EMAIL_TO`   | `owner@example.com`             | Recipient(s), comma-separated          |
| `CONTACT_EMAIL_CC`   | `dev@example.com`               | Optional, comma-separated              |

Replies go straight to the visitor (the email's reply-to is their address). The subject is tagged `(Preview)` on Vercel preview deployments and `(Dev mode)` locally.

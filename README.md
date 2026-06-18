# Lumera Interiors — Full Stack Interior Design Platform

A modern, premium, full-stack Interior Design company website.

**Tech Stack:** React + TypeScript + Tailwind CSS + Framer Motion (frontend), Node.js + Express + MongoDB + JWT + Cloudinary + Nodemailer (backend).

## Project Structure

```
lumera-interiors/
├── backend/      # Express API, MongoDB models, auth, routes
└── frontend/     # React + Vite + Tailwind app
```

## What's Included

- **Public site**: Home (hero, services, why-us, process, testimonials, pricing, FAQ), Services (10 categories + detail/inquiry pages), Portfolio (filters, lightbox, before/after, favorites), Design Style Explorer (8 styles with palettes), Pricing (3 packages + comparison table), AI Cost Calculator (instant estimate, material suggestions, package recommendation), Blog (categories, tags, comments), Contact (form + free consultation booking + map + WhatsApp).
- **Auth**: Register/Login (JWT), Forgot/Reset password (email), Google login stub, profile management, dark/light mode.
- **User dashboard**: consultation requests, saved/favorite portfolio items.
- **Admin dashboard**: analytics overview (charts via Recharts), lead CRM (status pipeline), consultation management, portfolio/project management (status pipeline + progress tracking), testimonial approval, blog management.
- **Backend**: REST API with validation, JWT auth + role-based access (`user`/`admin`/`designer`), Cloudinary image uploads, Nodemailer email notifications (consultation bookings, leads, password reset).

## Setup

### 1. Backend

```bash
cd backend
cp .env.example .env   # fill in MongoDB URI, JWT secret, SMTP, Cloudinary creds
npm install
npm run dev             # starts on http://localhost:5000
```

Seed sample data (10 services, 6 portfolio projects, testimonials, and an admin user):

```bash
node seed.js
```

Default admin login after seeding: `admin@lumerainteriors.com` / `Admin@123` — **change this immediately in production**.

### 2. Frontend

```bash
cd frontend
cp .env.example .env   # set VITE_API_URL if backend isn't on localhost:5000
npm install
npm run dev             # starts on http://localhost:5173
```

## Notes & Next Steps for Production

- **Image uploads**: Cloudinary credentials must be set in `backend/.env`. The admin Projects/Blog forms currently submit text fields only — wire up `<input type="file" multiple>` with `FormData` to use the existing `upload.array('images')` / `upload.single('coverImage')` middleware.
- **Google Login**: the `/api/auth/google` endpoint accepts a verified profile object. Integrate Google Identity Services (GSI) on the frontend and verify the ID token server-side (e.g. with `google-auth-library`) before calling this endpoint.
- **Rich Text Editor**: the blog content field accepts HTML. Integrate an editor like TipTap or Quill on the admin Blog tab for a true WYSIWYG experience.
- **Revenue analytics**: the `/api/analytics/overview` revenue figure is a placeholder — connect it to your invoicing/payments data.
- **WhatsApp**: the floating WhatsApp link in the footer/contact page uses `wa.me` — replace the phone number with your business number.
- **SEO**: each page sets a `<title>`/meta via `index.html` defaults; for per-page SEO, consider adding `react-helmet-async` and using the `seoTitle`/`seoDescription` fields already present on blog posts.
- **Security**: add rate limiting (e.g. `express-rate-limit`), helmet, and input sanitization before production deployment.

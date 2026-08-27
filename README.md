# NexBuild Studio — Freelance Portfolio Web App

A full-stack portfolio site for a 2-person full-stack + AI engineering freelance team.

- **Frontend:** React (JavaScript) + Tailwind CSS + Framer Motion, built with Vite
- **Backend:** Node.js + Express + Nodemailer (contact form emails) + JSON file lead storage

---

## 1. Project Structure

```
freelance-portfolio/
├── backend/
│   ├── server.js            # Express app entry point
│   ├── routes/
│   │   ├── contact.js       # POST /api/contact - validates + emails + saves lead
│   │   └── leads.js         # GET /api/leads - protected admin view of saved leads
│   ├── utils/
│   │   ├── mailer.js        # Nodemailer transport + email template
│   │   └── leadsStore.js    # Simple JSON file read/write helpers
│   ├── data/leads.json      # Leads are stored here (backup, in case email fails)
│   ├── .env.example         # Copy to .env and fill in real values
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # Navbar, Hero, About, Services, Team, Contact, etc.
    │   ├── data/content.js  # ALL editable site content lives here (see below)
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env.example         # Copy to .env - points frontend to backend URL
    └── package.json
```

---

## 2. Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env
# edit .env with your email (SMTP) credentials — see section 3 below
npm run dev        # starts on http://localhost:5000 (uses nodemon)
# or: npm start
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env    # defaults already point to localhost:5000, edit if needed
npm run dev              # starts on http://localhost:5173
```

Open **http://localhost:5173** in your browser. Submitting the contact form will POST to the
backend, which emails you the details and also saves a backup copy to
`backend/data/leads.json`.

---

## 3. Setting Up Email Notifications (Gmail example)

1. Go to your Google Account → **Security** → turn on **2-Step Verification** (required).
2. Go to **Security → App Passwords**, generate a new app password (choose "Mail" as the app).
3. In `backend/.env`, set:
   ```
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=465
   SMTP_SECURE=true
   SMTP_USER=youremail@gmail.com
   SMTP_PASS=the_16_character_app_password
   NOTIFY_EMAIL=youremail@gmail.com
   ```
4. Restart the backend. Test by submitting the contact form on the site — you should receive an
   email with the client's Name, Email, Phone, Company, Project Type, Budget, and Message.

You can use any other SMTP provider (Outlook, Zoho, SendGrid, etc.) by changing `SMTP_HOST` /
`SMTP_PORT` / `SMTP_SECURE` accordingly.

> If email sending ever fails (wrong credentials, provider downtime, etc.), the lead is still
> saved to `backend/data/leads.json` so nothing is lost. You can view all saved leads by visiting
> `GET /api/leads` with header `x-admin-key: <ADMIN_KEY from your .env>` (add `ADMIN_KEY=something-secret`
> to `backend/.env` to enable this).

---

## 4. Updating Site Content (no code experience needed)

Almost everything on the site — your name/brand, service descriptions, team bios, partner
companies, portfolio projects, testimonials, and FAQs — lives in a single file:

```
frontend/src/data/content.js
```

Open it and edit the plain JavaScript objects/arrays. Look for the `founders` array to update
your own and your co-founder's bio, skills, and years of experience once resumes are ready, and
the `partners` array to swap in real partner company names/logos.

---

## 5. Deployment Notes

- **Frontend:** `npm run build` inside `frontend/` produces a static `dist/` folder — deployable to
  Vercel, Netlify, or any static host.
- **Backend:** deployable to Render, Railway, a VPS, etc. Make sure to set the same environment
  variables from `.env.example` in your hosting provider's dashboard, and update
  `CLIENT_ORIGIN` to your deployed frontend URL, plus `VITE_API_BASE_URL` in the frontend to your
  deployed backend URL.
- The `backend/data/leads.json` file storage works fine for getting started, but on most hosting
  platforms the filesystem is not persistent across deploys — consider migrating to MongoDB later
  if you rely on this data long-term (the code is structured so this is a small change, isolated
  to `backend/utils/leadsStore.js`).

---

## 6. What's Still a Placeholder

Search for comments starting with `PLACEHOLDER` in `frontend/src/data/content.js` to find every
piece of content you'll want to swap out:
- Founder names, bios, skills (from your resumes)
- Extended team / bench members
- Partner company names/logos
- Portfolio case studies
- Testimonials
- Brand name, email, phone, WhatsApp number (in the `brand` object)

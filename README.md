# ArmUp Studio Website

The studio site for a group of 20+ full-stack and AI engineers.

- **Frontend:** React (JavaScript) + Tailwind CSS + Framer Motion, built with Vite
- **Backend:** Node.js + Express + Nodemailer (contact form emails) + MongoDB or JSON file storage

---

## 1. Project Structure

```
ArmUp/
├── backend/
│   ├── server.js            # Express app entry point
│   ├── routes/
│   │   ├── contact.js       # POST /api/contact - validates + emails + saves lead
│   │   ├── content.js       # /api/content - public read; add/edit/delete need the admin key
│   │   ├── analytics.js     # /api/analytics - counts visits; reading needs the admin key
│   │   └── leads.js         # GET /api/leads - admin view of saved leads
│   ├── middleware/requireAdmin.js  # Checks the x-admin-key header
│   ├── utils/               # Mailer, storage (MongoDB or files), content rules, analytics
│   ├── data/                # Saved data when MONGODB_URI is not set (git-ignored)
│   ├── .env.example         # Copy to .env and fill in real values
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # Navbar, Hero, About, Services, Team, Contact, etc.
    │   ├── admin/           # The /admin page
    │   ├── data/content.js  # Editable site content lives here (see below)
    │   ├── hooks/           # Theme (follows the OS until toggled) and active nav section
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css        # Colour tokens for both themes, glass styles, background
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
npm run dev        # starts on http://localhost:5050 (uses nodemon)
# or: npm start
```

### Frontend

```bash
cd frontend
npm install
cp .env.example .env    # defaults already point to localhost:5050, edit if needed
npm run dev              # starts on http://localhost:5180
```

Open **http://localhost:5180** in your browser. Submitting the contact form will POST to the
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
   email with the client's Name, Email, Phone, Company, Project Type, and Message.

You can use any other SMTP provider (Outlook, Zoho, SendGrid, etc.) by changing `SMTP_HOST` /
`SMTP_PORT` / `SMTP_SECURE` accordingly.

### On Render's free plan: use Resend

Render's free plan blocks the ports Gmail needs, so emails have to go over HTTPS instead:

1. Sign up at resend.com with the address that should receive the messages, and create an API key.
2. On Render, set `RESEND_API_KEY` to that key and `NOTIFY_EMAIL` to the same address.

To send to other addresses, verify your own domain in Resend and set `RESEND_FROM`.

> If email sending ever fails (wrong credentials, provider downtime, etc.), the lead is still
> saved to `backend/data/leads.json` so nothing is lost. You can view all saved leads by visiting
> `GET /api/leads` with header `x-admin-key: <ADMIN_KEY from your .env>` (set `ADMIN_KEY`
> in `backend/.env` to enable this).

---

## 4. Updating the Site

### Admin page (team, partners, testimonials, messages, analytics)

1. Set `ADMIN_KEY` in `backend/.env` to a long random value and restart the backend.
2. Open `/admin` (locally http://localhost:5180/admin) and sign in with that key.

Changes appear on the site on the next page load. The Partners and Testimonials sections stay hidden
while they are empty. Team members show as moving cards below the co-founders.

### Everything else

The rest of the copy (brand details, stats, services, co-founders, process, tech stack, FAQs) is in
`frontend/src/data/content.js`. Colours for both themes are CSS variables at the top of
`frontend/src/index.css`.

---

## 5. Deployment Notes

- **Frontend:** `npm run build` inside `frontend/` produces a static `dist/` folder — deployable to
  Vercel, Netlify, or any static host.
- **Backend:** deployable to Render, Railway, a VPS, etc. Make sure to set the same environment
  variables from `.env.example` in your hosting provider's dashboard, and update
  `CLIENT_ORIGIN` to your deployed frontend URL, set `TRUST_PROXY=1` if the host puts a proxy in
  front of the app, plus `VITE_API_BASE_URL` in the frontend to your
  deployed backend URL.
- **Permanent storage (free):** messages, team, partners, testimonials and analytics are saved in MongoDB
  when `MONGODB_URI` is set. Create a free M0 cluster at mongodb.com/atlas, allow access from anywhere
  (`0.0.0.0/0`, since Render's free plan has no fixed address), and paste the connection string into
  `MONGODB_URI`. Without it, data goes to files that most hosts wipe on every restart.
- **Analytics:** built in and free, at `/admin#analytics`. The backend keeps daily totals only: no cookies
  or IP addresses. Add `?utm_source=instagram` (or any name) to links you share to see which ones work.
- **`/admin` route:** the static host must serve `index.html` for `/admin`. `vercel.json` (Vercel) and
  `public/_redirects` (Netlify) already do this.

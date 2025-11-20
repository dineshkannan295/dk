
    # Job Tracker - Full Version (Option C)

    ## What's included

- Next.js frontend
- Firebase client setup (Auth + Firestore)
- Email/password signup + login
- Simple role handling (stored in `users` collection)
- Client-side Excel parsing using `xlsx` (SheetJS) and import to Firestore
- Real-time job list, allocate job, update status, add query
- Example `.env.example` for Vercel

## Setup (quick)
1. Create a Firebase project and enable Authentication (Email/Password) and Firestore.
2. Copy Firebase config values into `.env` on Vercel or local `.env.local` using `.env.example`.
3. Install and run locally:

```bash
npm install
npm run dev
```

## Deploy to Vercel
1. Push this repo to GitHub
2. Create a new project on Vercel -> import GitHub repo
3. Set the environment variables from `.env.example` in Vercel project settings
4. Deploy

## Notes
- For production, secure role assignment via Firebase Admin / custom claims.
- This project is a functional starter and will need styling and security hardening.

# Movie KH

Movie KH is a premium dark anime/video streaming frontend built with React, Vite, Tailwind CSS, React Router, Firebase Authentication, and Firebase Realtime Database.

This version is refactored for:

- login only
- realtime Firebase data
- direct media URL fields only
- no mock runtime fallback
- no upload flow inside the admin dashboard
- stronger mobile responsiveness across public pages and admin tools

## Stack

- React + Vite
- Tailwind CSS
- React Router
- Firebase Authentication
- Firebase Realtime Database

## Current behavior

- The app reads live data from Firebase Realtime Database using Vite env variables
- Authentication uses Firebase Email/Password login only
- Admin content forms store direct `thumbnailUrl`, `bannerUrl`, `trailerUrl`, and stream URLs in Realtime Database
- Thumbnail and banner URLs render live previews before save
- Sign up is disabled in the UI and service layer

## Environment

`.env` and `.env.example` use the provided Firebase project values:

```env
VITE_FIREBASE_API_KEY=AIzaSyAZfu8WCxAQIM_2Vb-WGY5SCuRdMaMP4zk
VITE_FIREBASE_AUTH_DOMAIN=movie-kh-dab6e.firebaseapp.com
VITE_FIREBASE_DATABASE_URL=https://movie-kh-dab6e-default-rtdb.asia-southeast1.firebasedatabase.app
VITE_FIREBASE_PROJECT_ID=movie-kh-dab6e
VITE_FIREBASE_STORAGE_BUCKET=movie-kh-dab6e.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=227048296292
VITE_FIREBASE_APP_ID=1:227048296292:web:1bb4fe32eabd371e353471
```

## Setup

1. Install dependencies

```bash
npm install
```

2. Start development

```bash
npm run dev
```

3. Build for production

```bash
npm run build
```

PowerShell copy command if you want to duplicate the example file manually:

```powershell
Copy-Item .env.example .env
```

## Firebase requirements

### Authentication

- Enable Email/Password sign-in
- Create accounts manually in Firebase Authentication
- For admin access, set `users/{uid}/role = "admin"` in Realtime Database

### Realtime Database

- Use the structure documented in `docs/firebase-schema.md`
- Store all application metadata in Realtime Database
- Save only direct media URLs inside the records

### Media fields

The admin dashboard expects direct URLs only:

- `thumbnailUrl`
- `bannerUrl`
- `trailerUrl`
- `streamUrl`
- `episodes/{videoId}/{episodeId}/qualities/1080p`
- `episodes/{videoId}/{episodeId}/qualities/720p`

These URLs can point to Firebase Storage, a CDN, or any public media host. The app no longer uploads files itself.

## Realtime Database seed data

Reference seed data is included in:

- `docs/sample-seed.json`
- `src/data/seed.js`

Use these as structure references when populating the live database.

## Main routes

- `/`
- `/browse`
- `/search`
- `/titles/:videoId`
- `/watch/:videoId/:episodeId?`
- `/categories/:categorySlug`
- `/auth`
- `/profile`
- `/admin`

## Deployment

1. Build the app

```bash
npm run build
```

2. Deploy the `dist` output to Firebase Hosting or any static hosting provider

`firebase.json` already includes SPA rewrites for client-side routing.

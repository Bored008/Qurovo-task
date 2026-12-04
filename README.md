# ABC Healthcare AI — Authentication & User Management

A Next.js (App Router, TypeScript, Tailwind CSS) implementation of the **ABC Healthcare AI** authentication experience, featuring full **Signup**, **Login**, **Logout**, **Password Reset**, and **User Removal** backed by local JSON file storage and salted `scrypt` password hashing.

## Features

- **Figma-Accurate Responsive UI**: Two-column dark-navy & soft-lavender authentication card (`#131d3b` canvas, `#0d243d` healthcare hero panel, `#f6f5fc` form surface, `#7020f0` → `#4908cc` gradient CTA) that adapts cleanly across desktop and mobile viewports.
- **Full Authentication Lifecycle**:
  - **User Signup** (`POST /api/auth/signup`) with email validation, duplicate email protection (`409 Conflict`), and automatic session creation.
  - **User Login** (`POST /api/auth/login`) with constant-time password verification.
  - **User Logout** (`POST /api/auth/logout`) clearing the HTTP-only session cookie.
  - **Password Reset** (`POST /api/auth/reset-password`) via the `Forgot password?` flow.
  - **User Removal** (`DELETE /api/users/[id]`) from the authenticated User Management dashboard, including self-account deletion with automatic session cleanup.
- **Local JSON Persistence (No External Database)**:
  - All user accounts are persisted in `data/users.json` inside the repository.
  - Mutations are serialized through an async write queue and committed atomically (temp file + rename) so data persists safely across server restarts.
- **Security**:
  - Passwords are hashed with Node.js `crypto.scryptSync` and a unique random 16-byte salt per user (`salt:hash`), verified using `crypto.timingSafeEqual`. Plaintext passwords are never stored or returned.
  - Sessions use HMAC-SHA256 signed `httpOnly`, `SameSite=Lax` cookies (`abc_session`).

## Tech Stack

- **Framework**: Next.js 16 (App Router) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4 + `Inter` (`next/font/google`)
- **Icons**: Figma SVG assets + `lucide-react`
- **Storage & Crypto**: Node.js `node:fs/promises` + `node:crypto`

## Project Structure

```text
├── data/
│   └── users.json                  # Local JSON user store (persisted in repo)
├── public/
│   └── assets/                     # Local PNG & SVG assets exported from Figma
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/
│   │   │   │   ├── login/route.ts
│   │   │   │   ├── logout/route.ts
│   │   │   │   ├── me/route.ts
│   │   │   │   ├── reset-password/route.ts
│   │   │   │   └── signup/route.ts
│   │   │   └── users/
│   │   │       ├── route.ts        # GET authenticated user list
│   │   │       └── [id]/route.ts   # DELETE user by ID
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AuthCard.tsx            # Login / Signup / Forgot Password UI
│   │   ├── AuthPortal.tsx          # Client session switcher
│   │   └── Dashboard.tsx           # Authenticated workspace & User Removal
│   └── lib/
│       ├── auth.ts                 # scrypt hashing & HMAC session cookies
│       ├── types.ts                # Shared TypeScript interfaces
│       └── userStore.ts            # Atomic JSON file store
└── package.json
```

## Setup & Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **(Optional) Configure session secret**:
   Set `AUTH_SECRET` in `.env.local` for production deployments:
   ```env
   AUTH_SECRET=your-long-random-secret
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Production build & start**:
   ```bash
   npm run build
   npm run start
   ```

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Register a new user, hash password, set session cookie |
| `POST` | `/api/auth/login` | Authenticate user and set session cookie |
| `POST` | `/api/auth/logout` | Clear session cookie |
| `GET` | `/api/auth/me` | Return currently authenticated user |
| `POST` | `/api/auth/reset-password` | Update password hash for an existing email |
| `GET` | `/api/users` | List registered users (authenticated, no hashes) |
| `DELETE` | `/api/users/[id]` | Delete an existing user from `data/users.json` |

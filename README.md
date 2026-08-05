# AuthApp — Production-Ready Next.js 15 + Prisma + MongoDB Atlas Auth

A production-ready authentication system built with **Next.js 15** (App Router), **React 19**, **TypeScript**, **Tailwind CSS**, **Prisma ORM v6**, **MongoDB Atlas**, and **JWT**.

Includes registration, login, logout, protected routes, profile editing, a glassmorphic dashboard, and Vercel deployment readiness.

---

## ✨ Features

- **Authentication Endpoints**:
  - `POST /api/auth/register` — Validate with Zod, hash password with `bcryptjs`, save document in MongoDB Atlas, set HttpOnly cookie.
  - `POST /api/auth/login` — Validate credentials against MongoDB, set HttpOnly cookie (`SameSite=Lax`).
  - `POST /api/auth/logout` — Clear HttpOnly authentication cookie.
  - `GET /api/auth/me` — Fetch current user from MongoDB Atlas (excluding password).
  - `PUT /api/profile/update` — Interactively update Full Name and Avatar URL directly in MongoDB.
- **Cookie Security**: JWT sessions stored in secure **HttpOnly, SameSite=Lax** cookies.
- **Password Security**: Passwords hashed with `bcryptjs` (salt rounds 12).
- **Middleware Guard**: Edge-compatible route protection (`jose`) for `/dashboard` and `/profile`.
- **UI/UX**: Responsive glassmorphism dashboard, stats cards, notifications dropdown, dark mode toggle, and Sonner toast alerts.

---

## 🧱 Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router), React 19 |
| Language | TypeScript |
| Styling | Tailwind CSS |
| ORM / Database | Prisma ORM v6 + MongoDB Atlas |
| Authentication | JWT (`jsonwebtoken` on server, `jose` in middleware) |
| Password Hashing | bcryptjs |
| Validation | Zod |
| Forms | React Hook Form + `@hookform/resolvers` |
| UI Icons | lucide-react |
| Notifications | sonner |

---

## 📁 Project Structure

```text
auth-project/
├── app/
│   ├── layout.tsx              # Root layout, theme script, Toaster
│   ├── globals.css             # Glassmorphism utilities & Tailwind CSS
│   ├── page.tsx                # Landing page
│   ├── login/page.tsx          # Login page
│   ├── register/page.tsx       # Registration page
│   ├── dashboard/page.tsx      # Protected dashboard page
│   ├── profile/page.tsx        # Protected profile page with MongoDB edit
│   └── api/
│       ├── auth/
│       │   ├── login/route.ts
│       │   ├── register/route.ts
│       │   ├── logout/route.ts
│       │   └── me/route.ts
│       └── profile/
│           └── update/route.ts # PUT /api/profile/update
├── components/
│   ├── Header.tsx
│   ├── Navbar.tsx
│   ├── Sidebar.tsx
│   ├── DashboardShell.tsx
│   ├── LoginForm.tsx
│   ├── RegisterForm.tsx
│   ├── DashboardCards.tsx
│   ├── ProfileCard.tsx
│   ├── Loading.tsx
│   ├── Button.tsx
│   └── Input.tsx
├── lib/
│   ├── prisma.ts               # Singleton PrismaClient
│   ├── jwt.ts                  # JWT token signing & verification
│   ├── auth.ts                 # getCurrentUser() helper
│   ├── validation.ts            # Zod schemas
│   └── cookies.ts               # HttpOnly cookie helpers
├── prisma/
│   └── schema.prisma            # MongoDB Prisma Schema
├── middleware.ts                # Route protection middleware
├── .env.example
├── README.md
├── LICENSE
├── package.json
└── tsconfig.json
```

---

## 🚀 Local Setup

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Create `.env`:

```env
DATABASE_URL="mongodb+srv://USERNAME:PASSWORD@cluster.mongodb.net/auth_project"
JWT_SECRET="your_strong_random_jwt_secret_key"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

### 3. Generate Prisma Client & Push Database Schema

```bash
npx prisma generate
npx prisma db push
```

### 4. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

---

## 🌐 Deploy to Vercel

1. Push your repository to GitHub.
2. Import your GitHub repository in [Vercel](https://vercel.com).
3. Add the following **Environment Variables** in Vercel settings:
   - `DATABASE_URL` = `mongodb+srv://<username>:<password>@<cluster-url>/auth_project`
   - `JWT_SECRET` = `your_production_jwt_secret`
   - `NEXT_PUBLIC_APP_URL` = `https://your-app.vercel.app`
4. Click **Deploy**. Vercel will build and deploy your project automatically.

---

## 📄 License

MIT — feel free to use this codebase for your own projects.

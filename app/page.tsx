import Link from "next/link";
import { ShieldCheck, Lock, Zap, ArrowRight } from "lucide-react";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

const features = [
  {
    icon: Lock,
    title: "JWT + HttpOnly cookies",
    description:
      "Sessions are signed with JWT and stored in secure, HttpOnly, SameSite=Strict cookies.",
  },
  {
    icon: ShieldCheck,
    title: "bcrypt password hashing",
    description:
      "Passwords are never stored in plain text — every password is hashed with bcrypt.",
  },
  {
    icon: Zap,
    title: "Fast, validated forms",
    description:
      "React Hook Form + Zod give instant, type-safe validation on every field.",
  },
];

export default async function HomePage() {
  const user = await getCurrentUser();
  if (user) {
    redirect("/dashboard");
  }

  return (
    <main className="min-h-screen gradient-bg">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 text-sm font-bold text-white">
            A
          </div>
          <span className="text-lg font-bold gradient-text">AuthApp</span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/login"
            className="rounded-xl px-4 py-2 text-sm font-medium text-slate-600 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-slate-800/60"
          >
            Log in
          </Link>
          <Link
            href="/register"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:brightness-110"
          >
            Get started
          </Link>
        </div>
      </nav>

      <section className="mx-auto flex max-w-4xl flex-col items-center px-6 py-20 text-center fade-in">
        <span className="mb-5 rounded-full bg-indigo-100 dark:bg-indigo-950 px-4 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
          Production-ready authentication
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-6xl">
          Secure auth, <span className="gradient-text">built right</span>.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-slate-600 dark:text-slate-300">
          A complete authentication system with JWT sessions, HttpOnly
          cookies, bcrypt hashing, and a polished dashboard — ready to power
          your next application.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/register"
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/25 hover:brightness-110"
          >
            Create a free account
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/login"
            className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white/60 dark:bg-slate-800/60 px-6 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-white dark:hover:bg-slate-800"
          >
            I already have an account
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-6 pb-24 sm:grid-cols-3">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div key={feature.title} className="glass-card slide-up p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-800 dark:text-slate-100">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                {feature.description}
              </p>
            </div>
          );
        })}
      </section>
    </main>
  );
}

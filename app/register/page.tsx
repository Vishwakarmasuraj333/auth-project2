import Link from "next/link";
import { Lock } from "lucide-react";
import RegisterForm from "@/components/RegisterForm";

export const metadata = {
  title: "Create account — AuthApp",
};

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center gradient-bg px-4 py-12">
      <div className="w-full max-w-md fade-in">
        <div className="mb-8 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600 text-white">
              <Lock className="h-4 w-4" />
            </div>
            <span className="text-xl font-bold gradient-text">AuthApp</span>
          </Link>
        </div>

        <div className="glass-card p-8">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100">
            Create your account
          </h1>
          <p className="mt-1 mb-6 text-sm text-slate-500 dark:text-slate-400">
            Start your journey in seconds
          </p>
          <RegisterForm />
        </div>
      </div>
    </main>
  );
}

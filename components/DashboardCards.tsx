import {
  Activity,
  ShieldCheck,
  Clock,
  TrendingUp,
  UserPlus,
  Settings,
  KeyRound,
  BarChart3,
} from "lucide-react";
import type { SafeUser } from "@/lib/auth";

interface DashboardCardsProps {
  user: SafeUser;
}

const stats = [
  {
    label: "Account status",
    value: "Active",
    icon: ShieldCheck,
    accent: "from-emerald-500 to-teal-500",
  },
  {
    label: "Session type",
    value: "Secure JWT",
    icon: KeyRound,
    accent: "from-indigo-500 to-blue-500",
  },
  {
    label: "Last activity",
    value: "Just now",
    icon: Clock,
    accent: "from-amber-500 to-orange-500",
  },
  {
    label: "Engagement",
    value: "+12.4%",
    icon: TrendingUp,
    accent: "from-purple-500 to-pink-500",
  },
];

const quickActions = [
  { label: "Edit profile", icon: UserPlus, href: "/profile" },
  { label: "Account settings", icon: Settings, href: "/profile" },
  { label: "Security", icon: ShieldCheck, href: "/profile" },
];

export default function DashboardCards({ user }: DashboardCardsProps) {
  const memberSince = new Intl.DateTimeFormat("en-US", {
    month: "long",
    year: "numeric",
  }).format(new Date(user.createdAt));

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="glass-card slide-up p-5">
              <div
                className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.accent} text-white`}
              >
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                {stat.label}
              </p>
              <p className="mt-1 text-xl font-bold text-slate-800 dark:text-slate-100">
                {stat.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Chart placeholder */}
        <div className="glass-card p-6 lg:col-span-2" id="analytics">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
              <BarChart3 className="h-5 w-5 text-indigo-500" />
              Activity overview
            </h3>
            <span className="rounded-full bg-indigo-100 dark:bg-indigo-950 px-3 py-1 text-xs font-medium text-indigo-600 dark:text-indigo-300">
              Last 7 days
            </span>
          </div>
          <div className="flex h-56 items-end justify-between gap-2 rounded-xl bg-gradient-to-t from-indigo-50 dark:from-indigo-950/40 to-transparent p-4">
            {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
              <div key={i} className="flex flex-1 flex-col items-center gap-2">
                <div
                  className="w-full rounded-t-lg bg-gradient-to-t from-indigo-600 to-purple-500 transition-all duration-500 hover:opacity-80"
                  style={{ height: `${height}%` }}
                />
                <span className="text-[10px] text-slate-400">
                  {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
                </span>
              </div>
            ))}
          </div>
          <p className="mt-3 text-xs text-slate-400">
            Chart placeholder — connect real analytics data to populate this
            view.
          </p>
        </div>

        {/* Recent activity */}
        <div className="glass-card p-6">
          <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-800 dark:text-slate-100">
            <Activity className="h-5 w-5 text-indigo-500" />
            Recent activity
          </h3>
          <ul className="space-y-4">
            <li className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-500" />
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Logged in successfully
                </p>
                <p className="text-xs text-slate-400">Just now</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-indigo-500" />
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Account created
                </p>
                <p className="text-xs text-slate-400">{memberSince}</p>
              </div>
            </li>
            <li className="flex gap-3">
              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
              <div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Password securely hashed with bcrypt
                </p>
                <p className="text-xs text-slate-400">{memberSince}</p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Quick actions */}
      <div className="glass-card p-6">
        <h3 className="mb-4 font-semibold text-slate-800 dark:text-slate-100">
          Quick actions
        </h3>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <a
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-700 p-4 transition-all hover:border-indigo-300 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30"
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-100 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-300">
                  <Icon className="h-4 w-4" />
                </div>
                <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                  {action.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import DashboardShell from "@/components/DashboardShell";
import Header from "@/components/Header";
import ProfileCard from "@/components/ProfileCard";

export const metadata = {
  title: "Profile — AuthApp",
};

export default async function ProfilePage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <DashboardShell user={user}>
      <Header
        title="Profile"
        description="Manage your personal information and account security."
      />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <ProfileCard user={user} />
        </div>

        <div className="glass-card p-6 lg:col-span-2">
          <h3 className="mb-4 font-semibold text-slate-800 dark:text-slate-100">
            Account details
          </h3>
          <dl className="space-y-4 text-sm">
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-3">
              <dt className="text-slate-500 dark:text-slate-400">Full name</dt>
              <dd className="font-medium text-slate-800 dark:text-slate-100">
                {user.name}
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-3">
              <dt className="text-slate-500 dark:text-slate-400">Email</dt>
              <dd className="font-medium text-slate-800 dark:text-slate-100">
                {user.email}
              </dd>
            </div>
            <div className="flex items-center justify-between border-b border-slate-200/60 dark:border-slate-700/60 pb-3">
              <dt className="text-slate-500 dark:text-slate-400">Role</dt>
              <dd className="font-medium capitalize text-slate-800 dark:text-slate-100">
                {user.role.toLowerCase()}
              </dd>
            </div>
            <div className="flex items-center justify-between pb-1">
              <dt className="text-slate-500 dark:text-slate-400">
                Member since
              </dt>
              <dd className="font-medium text-slate-800 dark:text-slate-100">
                {new Intl.DateTimeFormat("en-US", {
                  dateStyle: "long",
                }).format(new Date(user.createdAt))}
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </DashboardShell>
  );
}

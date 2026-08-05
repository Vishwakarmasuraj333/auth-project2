import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import DashboardShell from "@/components/DashboardShell";
import Header from "@/components/Header";
import DashboardCards from "@/components/DashboardCards";

export const metadata = {
  title: "Dashboard — AuthApp",
};

export default async function DashboardPage() {
  const user = await getCurrentUser();

  if (!user) {
    redirect("/login");
  }

  return (
    <DashboardShell user={user}>
      <Header
        title="Dashboard"
        description="Here's what's happening with your account today."
      />
      <DashboardCards user={user} />
    </DashboardShell>
  );
}

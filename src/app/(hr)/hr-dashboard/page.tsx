import { cookies } from "next/headers";
import { HRDashboard } from "@/components/dashboard/HRDashboard";
import { SESSION_NAME } from "@/lib/session";

export default async function HRDashboardPage() {
  const actorName =
    (await cookies()).get(SESSION_NAME)?.value ?? "Amira Hassan";
  return <HRDashboard actorName={actorName} />;
}

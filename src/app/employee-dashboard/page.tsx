import { cookies } from "next/headers";
import { EmployeeDashboard } from "@/components/employee/EmployeeDashboard";
import { SESSION_NAME, SESSION_USER } from "@/lib/session";

export default async function EmployeeDashboardPage() {
  const store = await cookies();
  const currentUserId = store.get(SESSION_USER)?.value ?? "emp-06";
  const currentUserName = store.get(SESSION_NAME)?.value ?? "Employee";

  return (
    <EmployeeDashboard
      currentUserId={currentUserId}
      currentUserName={currentUserName}
    />
  );
}

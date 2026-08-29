import type { ReactNode } from "react";
import { cookies } from "next/headers";
import { AppShell } from "@/components/AppShell";
import { SESSION_NAME } from "@/lib/session";

export default async function HRGroupLayout({
  children,
}: {
  children: ReactNode;
}) {
  const name = (await cookies()).get(SESSION_NAME)?.value ?? "HR User";
  return <AppShell userName={name}>{children}</AppShell>;
}

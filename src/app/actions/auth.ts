"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authenticate, dashboardPath } from "@/data/mockUsers";
import { SESSION_NAME, SESSION_ROLE, SESSION_USER } from "@/lib/session";

export async function loginAction(formData: FormData) {
  const username = String(formData.get("username") ?? "");
  const password = String(formData.get("password") ?? "");
  const account = authenticate(username, password);

  if (!account) {
    redirect("/login?error=1");
  }

  const store = await cookies();
  const options = {
    httpOnly: true,
    sameSite: "lax" as const,
    path: "/",
  };
  store.set(SESSION_ROLE, account.role, options);
  store.set(SESSION_USER, account.profileId, options);
  store.set(SESSION_NAME, account.fullName, options);
  redirect(dashboardPath(account.role));
}

export async function logoutAction() {
  const store = await cookies();
  store.delete(SESSION_ROLE);
  store.delete(SESSION_USER);
  store.delete(SESSION_NAME);
  redirect("/login");
}

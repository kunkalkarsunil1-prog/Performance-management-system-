export type AuthRole = "HR" | "Admin" | "Employee";

export interface DemoAccount {
  username: string;
  password: string;
  role: AuthRole;
  profileId: string;
  fullName: string;
}

export const DEMO_PASSWORD = "demo";

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    username: "hr",
    password: DEMO_PASSWORD,
    role: "HR",
    profileId: "emp-03",
    fullName: "Amira Hassan",
  },
  {
    username: "admin",
    password: DEMO_PASSWORD,
    role: "Admin",
    profileId: "emp-01",
    fullName: "Priya Nair",
  },
  {
    username: "employee",
    password: DEMO_PASSWORD,
    role: "Employee",
    profileId: "emp-06",
    fullName: "Rohan Mehta",
  },
];

export function authenticate(
  username: string,
  password: string,
): DemoAccount | null {
  const normalized = username.trim().toLowerCase();
  return (
    DEMO_ACCOUNTS.find(
      (account) =>
        account.username === normalized && account.password === password,
    ) ?? null
  );
}

export function dashboardPath(role: AuthRole) {
  return role === "Employee" ? "/employee-dashboard" : "/hr-dashboard";
}

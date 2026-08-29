import type { Profile } from "@/types/pms";

export const DEMO_PROFILES: Profile[] = [
  {
    id: "emp-01",
    auth_user_id: "auth-01",
    full_name: "Priya Nair",
    email: "priya.nair@example.com",
    role: "Manager",
    department: "Engineering",
    manager_id: null,
  },
  {
    id: "emp-02",
    auth_user_id: "auth-02",
    full_name: "James Okonkwo",
    email: "james.okonkwo@example.com",
    role: "Manager",
    department: "Product",
    manager_id: null,
  },
  {
    id: "emp-03",
    auth_user_id: "auth-03",
    full_name: "Amira Hassan",
    email: "amira.hassan@example.com",
    role: "Manager",
    department: "People",
    manager_id: null,
  },
  {
    id: "emp-04",
    auth_user_id: "auth-04",
    full_name: "Daniel Cho",
    email: "daniel.cho@example.com",
    role: "Manager",
    department: "Engineering",
    manager_id: "emp-01",
  },
  {
    id: "emp-05",
    auth_user_id: "auth-05",
    full_name: "Sofia Alvarez",
    email: "sofia.alvarez@example.com",
    role: "Manager",
    department: "Product",
    manager_id: "emp-02",
  },
  {
    id: "emp-06",
    auth_user_id: "auth-06",
    full_name: "Rohan Mehta",
    email: "rohan.mehta@example.com",
    role: "Employee",
    department: "Engineering",
    manager_id: "emp-04",
  },
  {
    id: "emp-07",
    auth_user_id: "auth-07",
    full_name: "Elena Petrova",
    email: "elena.petrova@example.com",
    role: "Employee",
    department: "Engineering",
    manager_id: "emp-04",
  },
  {
    id: "emp-08",
    auth_user_id: "auth-08",
    full_name: "Marcus Webb",
    email: "marcus.webb@example.com",
    role: "Employee",
    department: "Engineering",
    manager_id: "emp-04",
  },
  {
    id: "emp-09",
    auth_user_id: "auth-09",
    full_name: "Aisha Khan",
    email: "aisha.khan@example.com",
    role: "Employee",
    department: "Engineering",
    manager_id: "emp-01",
  },
  {
    id: "emp-10",
    auth_user_id: "auth-10",
    full_name: "Noah Berg",
    email: "noah.berg@example.com",
    role: "Employee",
    department: "Engineering",
    manager_id: "emp-01",
  },
  {
    id: "emp-11",
    auth_user_id: "auth-11",
    full_name: "Mei Lin",
    email: "mei.lin@example.com",
    role: "Employee",
    department: "Product",
    manager_id: "emp-05",
  },
  {
    id: "emp-12",
    auth_user_id: "auth-12",
    full_name: "Tomás Silva",
    email: "tomas.silva@example.com",
    role: "Employee",
    department: "Marketing",
    manager_id: "emp-19",
  },
  {
    id: "emp-13",
    auth_user_id: "auth-13",
    full_name: "Hannah Brooks",
    email: "hannah.brooks@example.com",
    role: "Employee",
    department: "Marketing",
    manager_id: "emp-19",
  },
  {
    id: "emp-14",
    auth_user_id: "auth-14",
    full_name: "Kwame Mensah",
    email: "kwame.mensah@example.com",
    role: "Employee",
    department: "Design",
    manager_id: "emp-02",
  },
  {
    id: "emp-15",
    auth_user_id: "auth-15",
    full_name: "Leila Farouk",
    email: "leila.farouk@example.com",
    role: "Employee",
    department: "People",
    manager_id: "emp-03",
  },
  {
    id: "emp-16",
    auth_user_id: "auth-16",
    full_name: "Ivy Chen",
    email: "ivy.chen@example.com",
    role: "Employee",
    department: "People",
    manager_id: "emp-03",
  },
  {
    id: "emp-17",
    auth_user_id: "auth-17",
    full_name: "Omar Haddad",
    email: "omar.haddad@example.com",
    role: "Employee",
    department: "Sales",
    manager_id: "emp-03",
  },
  {
    id: "emp-18",
    auth_user_id: "auth-18",
    full_name: "Grace Okafor",
    email: "grace.okafor@example.com",
    role: "Employee",
    department: "Finance",
    manager_id: "emp-03",
  },
  {
    id: "emp-19",
    auth_user_id: "auth-19",
    full_name: "Jordan Blake",
    email: "jordan.blake@example.com",
    role: "Manager",
    department: "Marketing",
    manager_id: null,
  },
  {
    id: "emp-20",
    auth_user_id: "auth-20",
    full_name: "Sam Patel",
    email: "sam.patel@example.com",
    role: "Employee",
    department: "Marketing",
    manager_id: "emp-19",
  },
];

export function getProfileById(id: string) {
  return DEMO_PROFILES.find((profile) => profile.id === id);
}

export function getManagerName(profile: Profile) {
  if (!profile.manager_id) {
    return "—";
  }
  return getProfileById(profile.manager_id)?.full_name ?? "—";
}

export function getDirectReports(managerId: string) {
  return DEMO_PROFILES.filter((profile) => profile.manager_id === managerId);
}

import { LoginScreen } from "@/components/auth/LoginScreen";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  return <LoginScreen error={error === "1"} />;
}

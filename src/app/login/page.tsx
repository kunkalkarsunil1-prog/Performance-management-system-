import { User } from "lucide-react";
import { LoginForm } from "@/components/auth/LoginForm";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="flex min-h-screen min-w-[1280px] items-center justify-center bg-slate-200">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white px-10 py-12 shadow-lg">
        <div className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full bg-slate-100 text-slate-500 ring-4 ring-slate-50">
          <User className="h-12 w-12" />
        </div>
        <h1 className="text-center text-2xl font-semibold tracking-tight text-slate-900">
          Performance Management
        </h1>
        <p className="mt-2 text-center text-sm text-slate-500">
          Sign in to continue to your dashboard.
        </p>
        <div className="mt-8">
          <LoginForm error={error === "1"} />
        </div>
        <div className="mt-8 rounded-lg bg-slate-50 p-4 text-xs leading-6 text-slate-600">
          <p className="font-medium text-slate-700">Demo accounts (password: demo)</p>
          <p>
            <span className="font-mono">hr</span> → HR dashboard
          </p>
          <p>
            <span className="font-mono">admin</span> → Admin dashboard
          </p>
          <p>
            <span className="font-mono">employee</span> → Employee dashboard
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import { Lock, User } from "lucide-react";
import { loginAction } from "@/app/actions/auth";

export function LoginForm({ error }: { error: boolean }) {
  return (
    <form action={loginAction} className="space-y-4">
      {error ? (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Invalid username or password.
        </p>
      ) : null}
      <label className="block">
        <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
          <User className="h-4 w-4" />
          Username
        </span>
        <input
          name="username"
          autoComplete="username"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none ring-slate-400 focus:ring-2"
          placeholder="hr, admin, or employee"
        />
      </label>
      <label className="block">
        <span className="mb-1.5 flex items-center gap-2 text-sm font-medium text-slate-700">
          <Lock className="h-4 w-4" />
          Password
        </span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          required
          className="w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm outline-none ring-slate-400 focus:ring-2"
          placeholder="demo"
        />
      </label>
      <button
        type="submit"
        className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-800"
      >
        Login
      </button>
    </form>
  );
}

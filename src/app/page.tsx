import Link from "next/link";
import { AppHeader, isSupabaseConfigured } from "@/components/AppHeader";
import { DEMO_PROFILES } from "@/data/demoEmployees";

const entities = [
  {
    name: "Goals",
    href: "/goals",
    fields: "title, status, approval_status",
    note: "Employee objectives awaiting manager approval.",
  },
  {
    name: "Appraisals",
    href: "/appraisals",
    fields: "self_rating, manager_rating, status",
    note: "Cycle-based reviews with 1–5 ratings and written feedback.",
  },
  {
    name: "HR dashboard",
    href: "/hr",
    fields: "headcount, reviews, goals",
    note: "Executive overview, department filters, and the 20-person directory.",
  },
];

export default function Home() {
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const envReady = isSupabaseConfigured();
  const managers = DEMO_PROFILES.filter((p) => p.role === "Manager").length;
  const employees = DEMO_PROFILES.filter((p) => p.role === "Employee").length;

  return (
    <div className="flex min-h-full flex-col">
      <AppHeader envReady={envReady} />

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-10">
        <section className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Directory
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            {DEMO_PROFILES.length} demo people are loaded locally (
            {managers} managers, {employees} employees). Tap a card below or
            use the menu to open HR, People, Goals, and Appraisals.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Environment
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Demo records do not need keys. Add{" "}
            <code className="font-mono text-slate-800">
              NEXT_PUBLIC_SUPABASE_URL
            </code>{" "}
            and{" "}
            <code className="font-mono text-slate-800">
              NEXT_PUBLIC_SUPABASE_ANON_KEY
            </code>{" "}
            in Vercel when you are ready to persist real data.
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li className="flex items-center justify-between gap-4 border-b border-slate-100 py-2">
              <span className="font-mono text-slate-700">
                NEXT_PUBLIC_SUPABASE_URL
              </span>
              <span className="text-slate-500">
                {hasSupabaseUrl ? "Present" : "Missing"}
              </span>
            </li>
            <li className="flex items-center justify-between gap-4 py-2">
              <span className="font-mono text-slate-700">
                NEXT_PUBLIC_SUPABASE_ANON_KEY
              </span>
              <span className="text-slate-500">
                {hasAnonKey ? "Present" : "Missing"}
              </span>
            </li>
          </ul>
        </section>

        <section>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Open a section
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {entities.map((entity) => (
              <Link
                key={entity.name}
                href={entity.href}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-400 hover:shadow"
              >
                <h4 className="text-base font-semibold text-slate-900">
                  {entity.name}
                </h4>
                <p className="mt-2 font-mono text-xs text-slate-500">
                  {entity.fields}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {entity.note}
                </p>
                <p className="mt-4 text-sm font-medium text-indigo-700">
                  Open →
                </p>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

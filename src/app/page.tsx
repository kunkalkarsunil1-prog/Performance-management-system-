const entities = [
  {
    name: "Goal",
    fields: "title, status, approval_status",
    note: "Employee objectives awaiting manager approval.",
  },
  {
    name: "Appraisal",
    fields: "self_rating, manager_rating, status",
    note: "Cycle-based reviews with 1–5 ratings and written feedback.",
  },
  {
    name: "Profile",
    fields: "role, department, manager_id",
    note: "Employees and managers linked through reporting lines.",
  },
];

export default function Home() {
  const hasSupabaseUrl = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL);
  const hasAnonKey = Boolean(process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const envReady =
    hasSupabaseUrl &&
    hasAnonKey &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL?.includes("your-project-ref") &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY !== "your-anon-key";

  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Chrome desktop
            </p>
            <h1 className="text-lg font-semibold tracking-tight">
              Performance Management System
            </h1>
          </div>
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              envReady
                ? "bg-emerald-50 text-emerald-800"
                : "bg-amber-50 text-amber-800"
            }`}
          >
            {envReady ? "Supabase configured" : "Awaiting Supabase keys"}
          </span>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-10 px-6 py-10">
        <section className="max-w-2xl">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">
            Initial project setup
          </h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            This app is scaffolded with Next.js App Router, TypeScript, and
            Tailwind CSS. Browser and server Supabase clients are in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm">
              src/lib
            </code>
            . Core PMS entities live in{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-sm">
              src/types/pms.ts
            </code>
            .
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Environment
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            Copy{" "}
            <code className="font-mono text-slate-800">.env.example</code> to{" "}
            <code className="font-mono text-slate-800">.env.local</code> and
            replace the placeholders with your project URL and anon key.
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
            Core entities
          </h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {entities.map((entity) => (
              <article
                key={entity.name}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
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
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

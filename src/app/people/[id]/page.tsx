import Link from "next/link";
import { notFound } from "next/navigation";
import { AppHeader, isSupabaseConfigured } from "@/components/AppHeader";
import {
  getDirectReports,
  getManagerName,
  getProfileById,
} from "@/data/demoEmployees";

export default async function PersonPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const profile = getProfileById(id);
  if (!profile) {
    notFound();
  }

  const reports = getDirectReports(profile.id);
  const envReady = isSupabaseConfigured();

  return (
    <div className="flex min-h-full flex-col">
      <AppHeader envReady={envReady} />
      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-10">
        <Link href="/people" className="text-sm text-slate-600 hover:underline">
          ← People
        </Link>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight">
          {profile.full_name}
        </h2>
        <p className="mt-1 text-slate-600">{profile.email}</p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Role
            </dt>
            <dd className="mt-1 text-sm font-medium">{profile.role}</dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Department
            </dt>
            <dd className="mt-1 text-sm font-medium">{profile.department}</dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Manager
            </dt>
            <dd className="mt-1 text-sm font-medium">
              {getManagerName(profile)}
            </dd>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Direct reports
            </dt>
            <dd className="mt-1 text-sm font-medium">{reports.length}</dd>
          </div>
        </dl>

        {reports.length > 0 ? (
          <section className="mt-10">
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Team
            </h3>
            <ul className="mt-4 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white shadow-sm">
              {reports.map((report) => (
                <li key={report.id}>
                  <Link
                    href={`/people/${report.id}`}
                    className="flex items-center justify-between px-4 py-3 hover:bg-slate-50"
                  >
                    <span className="font-medium">{report.full_name}</span>
                    <span className="text-sm text-slate-500">
                      {report.department}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>
    </div>
  );
}

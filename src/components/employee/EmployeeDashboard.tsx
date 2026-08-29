"use client";

import { useState } from "react";
import { CheckSquare, LayoutDashboard, LogOut, Users } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { DEMO_PROFILES } from "@/data/demoEmployees";
import { HR_EMPLOYEES } from "@/data/hrEmployees";
import {
  appraisalForEmployee,
  goalsForEmployee,
} from "@/data/demoPerformance";
import type { GoalStatus } from "@/types/pms";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const TRACKERS: GoalStatus[] = ["Not Started", "In Progress", "Achieved"];

export function EmployeeDashboard({
  currentUserId,
  currentUserName,
}: {
  currentUserId: string;
  currentUserName: string;
}) {
  const [selectedId, setSelectedId] = useState<string | "all">(currentUserId);

  const selectedProfile =
    selectedId === "all"
      ? null
      : DEMO_PROFILES.find((profile) => profile.id === selectedId) ?? null;

  const goals =
    selectedId === "all"
      ? DEMO_PROFILES.flatMap((profile) => goalsForEmployee(profile.id))
      : goalsForEmployee(selectedId);

  const counts = {
    "Not Started": goals.filter((g) => g.status === "Not Started").length,
      "In Progress": goals.filter((g) => g.status === "In Progress").length,
    Achieved: goals.filter((g) => g.status === "Achieved").length,
  };

  const hrRow = selectedProfile
    ? HR_EMPLOYEES.find((row) => row.id === selectedProfile.id)
    : null;
  const appraisal = selectedProfile
    ? appraisalForEmployee(selectedProfile.id)
    : undefined;

  return (
    <div className="flex min-h-screen min-w-[1280px] bg-slate-100">
      <aside className="flex w-72 shrink-0 flex-col border-r border-slate-800 bg-slate-900 text-slate-200">
        <div className="border-b border-slate-800 px-4 py-5">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
            PMS
          </p>
          <p className="mt-1 font-semibold text-white">Employee view</p>
        </div>
        <button
          type="button"
          onClick={() => setSelectedId("all")}
          className={`mx-3 mt-3 flex items-center gap-2 rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
            selectedId === "all"
              ? "bg-slate-800 text-white"
              : "text-slate-300 hover:bg-slate-800"
          }`}
        >
          <Users className="h-4 w-4" />
          All Employees
        </button>
        <div className="mt-2 flex-1 overflow-y-auto px-2 pb-3">
          {DEMO_PROFILES.map((profile) => (
            <button
              key={profile.id}
              type="button"
              onClick={() => setSelectedId(profile.id)}
              className={`mb-1 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm ${
                selectedId === profile.id
                  ? "bg-slate-800 text-white"
                  : "text-slate-300 hover:bg-slate-800"
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-700 text-xs font-semibold">
                {initials(profile.full_name)}
              </span>
              <span className="min-w-0">
                <span className="block truncate font-medium">
                  {profile.full_name}
                </span>
                <span className="block truncate text-xs text-slate-400">
                  {profile.department}
                </span>
              </span>
            </button>
          ))}
        </div>
        <div className="border-t border-slate-800 p-4">
          <div className="mb-3 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500 text-xs font-semibold text-white">
              {initials(currentUserName)}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-white">
                {currentUserName}
              </p>
              <p className="text-xs text-slate-400">Signed in</p>
            </div>
          </div>
          <form action={logoutAction}>
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800"
            >
              <LogOut className="h-4 w-4" />
              Log out
            </button>
          </form>
        </div>
      </aside>

      <main className="flex-1 overflow-auto px-8 py-8">
        <div className="mb-6 flex items-center gap-2 text-slate-500">
          <LayoutDashboard className="h-4 w-4" />
          <span className="text-sm">Performance</span>
        </div>

        {selectedId === "all" ? (
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              All employees
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {DEMO_PROFILES.length} people in the demo directory. Select a name
              in the sidebar to open an individual scorecard.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4">
              {TRACKERS.map((status) => (
                <article
                  key={status}
                  className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    {status}
                  </p>
                  <p className="mt-2 text-3xl font-semibold">{counts[status]}</p>
                  <p className="mt-1 text-sm text-slate-500">goals</p>
                </article>
              ))}
            </div>
          </div>
        ) : selectedProfile ? (
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">
              {selectedProfile.full_name}
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              {selectedProfile.role} · {selectedProfile.department}
            </p>

            <section className="mt-6 grid grid-cols-4 gap-4">
              <Metric
                label="Goal progress"
                value={`${hrRow?.goalsCompleted ?? 0}/${hrRow?.goalsTotal ?? 0}`}
              />
              <Metric
                label="Review status"
                value={hrRow?.reviewStatus ?? "—"}
              />
              <Metric label="Manager" value={hrRow?.managerName ?? "—"} />
              <Metric
                label="1-to-1 appraisal"
                value={appraisal?.status ?? "Not started"}
              />
            </section>

            <section className="mt-8">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                Goal trackers
              </h2>
              <div className="mt-4 grid grid-cols-3 gap-4">
                {TRACKERS.map((status) => (
                  <article
                    key={status}
                    className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-semibold text-slate-800">
                        {status}
                      </p>
                      <CheckSquare className="h-4 w-4 text-slate-400" />
                    </div>
                    <p className="mt-3 text-3xl font-semibold">
                      {goals.filter((g) => g.status === status).length}
                    </p>
                    <ul className="mt-3 space-y-2 text-sm text-slate-600">
                      {goals
                        .filter((g) => g.status === status)
                        .map((goal) => (
                          <li key={goal.id}>{goal.title}</li>
                        ))}
                      {goals.filter((g) => g.status === status).length === 0 ? (
                        <li className="text-slate-400">None</li>
                      ) : null}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
                1-to-1 appraisal status
              </h2>
              {appraisal ? (
                <dl className="mt-4 grid grid-cols-3 gap-4 text-sm">
                  <div>
                    <dt className="text-slate-500">Cycle</dt>
                    <dd className="mt-1 font-medium">{appraisal.cycle_id}</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Self rating</dt>
                    <dd className="mt-1 font-medium">{appraisal.self_rating} / 5</dd>
                  </div>
                  <div>
                    <dt className="text-slate-500">Manager rating</dt>
                    <dd className="mt-1 font-medium">
                      {appraisal.manager_rating ?? "Pending"}
                    </dd>
                  </div>
                  <div className="col-span-3">
                    <dt className="text-slate-500">Self feedback</dt>
                    <dd className="mt-1">{appraisal.self_feedback}</dd>
                  </div>
                </dl>
              ) : (
                <p className="mt-3 text-sm text-slate-600">
                  No 1-to-1 appraisal has been opened for this employee in the
                  current cycle.
                </p>
              )}
            </section>
          </div>
        ) : null}
      </main>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
    </article>
  );
}

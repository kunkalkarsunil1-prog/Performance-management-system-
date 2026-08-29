"use client";

import { useMemo, useState, type ReactNode } from "react";
import Link from "next/link";
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Search,
  Users,
} from "lucide-react";
import { HRActionCenter } from "@/components/dashboard/HRActionCenter";
import {
  HR_EMPLOYEES,
  REVIEW_CYCLE_NAME,
  reviewStageCounts,
  type DepartmentFilter,
  type HREmployeeRow,
  type ReviewStage,
} from "@/data/hrEmployees";

const TABS: DepartmentFilter[] = ["All", "Engineering", "Marketing"];

function stageStyles(status: ReviewStage) {
  if (status === "Completed") {
    return "bg-emerald-50 text-emerald-800";
  }
  if (status === "Manager Review Pending") {
    return "bg-amber-50 text-amber-800";
  }
  return "bg-slate-100 text-slate-700";
}

export function HRDashboard({ actorName }: { actorName: string }) {
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState<DepartmentFilter>("All");
  const [rows, setRows] = useState<HREmployeeRow[]>(HR_EMPLOYEES);
  const [selectedId, setSelectedId] = useState("emp-06");

  const filtered = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesDept =
        department === "All" || row.department === department;
      const matchesQuery =
        needle.length === 0 ||
        row.name.toLowerCase().includes(needle) ||
        row.role.toLowerCase().includes(needle);
      return matchesDept && matchesQuery;
    });
  }, [department, query, rows]);

  const overviewRows =
    department === "All"
      ? rows
      : rows.filter((row) => row.department === department);
  const stages = reviewStageCounts(overviewRows);
  const headcount = overviewRows.length;
  const directReports = overviewRows.filter((row) => row.managerName !== "—")
    .length;
  const goalCompleted = overviewRows.reduce((sum, r) => sum + r.goalsCompleted, 0);
  const goalTotal = overviewRows.reduce((sum, r) => sum + r.goalsTotal, 0);
  const goalRate = goalTotal === 0 ? 0 : Math.round((goalCompleted / goalTotal) * 100);
  const cyclePct =
    overviewRows.length === 0
      ? 0
      : Math.round((stages.completed / overviewRows.length) * 100);
  const pendingApprovals = stages.managerPending;

  function approve(id: string) {
    setRows((current) =>
      current.map((row) =>
        row.id === id && row.reviewStatus === "Manager Review Pending"
          ? { ...row, reviewStatus: "Completed" }
          : row,
      ),
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
          HR admin
        </p>
        <h2 className="mt-1 text-3xl font-semibold tracking-tight">
          Executive dashboard
        </h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-600">
          Assign tasks, rate people, and watch live progress across all{" "}
          {HR_EMPLOYEES.length} employees. Changes sync to the employee workspace
          in this browser.
        </p>
      </div>

      <HRActionCenter
        selectedId={selectedId}
        onSelect={setSelectedId}
        actorName={actorName}
      />

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          icon={<Users className="h-5 w-5" />}
          label="Total headcount"
          value={String(headcount)}
          detail={`${directReports} employees / direct reports`}
        />
        <OverviewCard
          icon={<BarChart3 className="h-5 w-5" />}
          label="Active review cycle"
          value={`${cyclePct}% completed`}
          detail={REVIEW_CYCLE_NAME}
        />
        <OverviewCard
          icon={<CheckCircle2 className="h-5 w-5" />}
          label="Goal completion rate"
          value={`${goalRate}%`}
          detail={`${goalCompleted} of ${goalTotal} goals marked Achieved`}
        />
        <OverviewCard
          icon={<Clock className="h-5 w-5" />}
          label="Pending manager approvals"
          value={String(pendingApprovals)}
          detail="Manager Review Pending"
        />
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Department performance
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Filter Engineering vs Marketing. Other departments appear in All.
            </p>
          </div>
          <div className="flex rounded-lg border border-slate-200 bg-slate-50 p-1">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setDepartment(tab)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  department === tab
                    ? "bg-white text-slate-900 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-3 gap-4">
          <StageMeter
            label="Self-Appraisal Pending"
            count={stages.selfPending}
            total={overviewRows.length}
            barClass="bg-slate-500"
          />
          <StageMeter
            label="Manager Review Pending"
            count={stages.managerPending}
            total={overviewRows.length}
            barClass="bg-amber-500"
          />
          <StageMeter
            label="Completed"
            count={stages.completed}
            total={overviewRows.length}
            barClass="bg-emerald-500"
          />
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Employee directory
          </h3>
          <label className="relative block w-80">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name or role"
              className="w-full rounded-lg border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none ring-slate-400 focus:ring-2"
            />
          </label>
        </div>

        {filtered.length === 0 ? (
          <p className="px-5 py-10 text-center text-sm text-slate-500">
            No employees match “{query}”.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Name</th>
                  <th className="px-4 py-3 font-medium">Role</th>
                  <th className="px-4 py-3 font-medium">Department</th>
                  <th className="px-4 py-3 font-medium">Manager</th>
                  <th className="px-4 py-3 font-medium">Goal progress</th>
                  <th className="px-4 py-3 font-medium">Review status</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-slate-100 last:border-0"
                  >
                    <td className="px-4 py-3 font-medium text-slate-900">
                      <button
                        type="button"
                        onClick={() => setSelectedId(row.id)}
                        className={`text-left hover:underline ${
                          selectedId === row.id ? "text-indigo-700" : ""
                        }`}
                      >
                        {row.name}
                      </button>
                    </td>
                    <td className="px-4 py-3 text-slate-700">{row.role}</td>
                    <td className="px-4 py-3 text-slate-700">
                      {row.department}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {row.managerName}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {row.goalsCompleted}/{row.goalsTotal} Completed
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium ${stageStyles(row.reviewStatus)}`}
                      >
                        {row.reviewStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex flex-wrap gap-2">
                        <Link
                          href={`/people/${row.id}`}
                          className="rounded-md border border-slate-200 px-2 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50"
                        >
                          View
                        </Link>
                        <button
                          type="button"
                          disabled={row.reviewStatus !== "Manager Review Pending"}
                          onClick={() => approve(row.id)}
                          className="rounded-md bg-slate-900 px-2 py-1 text-xs font-medium text-white disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
                        >
                          Approve
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
          System settings
        </h3>
        <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
            <p className="text-slate-500">Active cycle</p>
            <p className="mt-1 font-medium text-slate-900">
              Q3 2026 Appraisal Cycle
            </p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
            <p className="text-slate-500">Reminder cadence</p>
            <p className="mt-1 font-medium text-slate-900">Weekly (demo)</p>
          </div>
          <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
            <p className="text-slate-500">Directory source</p>
            <p className="mt-1 font-medium text-slate-900">
              Local mock (20 employees)
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

function OverviewCard({
  icon,
  label,
  value,
  detail,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between text-slate-500">
        <p className="text-xs font-semibold uppercase tracking-wide">{label}</p>
        <span className="text-slate-400">{icon}</span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </article>
  );
}

function StageMeter({
  label,
  count,
  total,
  barClass,
}: {
  label: string;
  count: number;
  total: number;
  barClass: string;
}) {
  const pct = total === 0 ? 0 : Math.round((count / total) * 100);
  return (
    <div className="rounded-lg border border-slate-100 bg-slate-50 p-4">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-slate-800">{label}</span>
        <span className="text-slate-500">
          {count} · {pct}%
        </span>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className={`h-full rounded-full ${barClass}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

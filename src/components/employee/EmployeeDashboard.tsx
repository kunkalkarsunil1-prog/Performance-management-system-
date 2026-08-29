"use client";

import { useState } from "react";
import { CheckCircle2, Clock, LayoutDashboard, LogOut, Star, Users } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { DEMO_PROFILES } from "@/data/demoEmployees";
import { updateTaskProgress } from "@/lib/pmsStore";
import { usePmsStore } from "@/lib/usePmsStore";
import type { TaskProgressStatus } from "@/types/pms";

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const STATUSES: TaskProgressStatus[] = [
  "Not Started",
  "In Progress",
  "Completed",
];

export function EmployeeDashboard({
  currentUserId,
  currentUserName,
}: {
  currentUserId: string;
  currentUserName: string;
}) {
  const [selectedId, setSelectedId] = useState<string | "all">(currentUserId);

  const { tasks, feedback, ready } = usePmsStore();
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const selectedProfile =
    selectedId === "all"
      ? null
      : DEMO_PROFILES.find((profile) => profile.id === selectedId) ?? null;

  const focusId = selectedId === "all" ? currentUserId : selectedId;
  const myTasks = tasks.filter((task) => task.employee_id === focusId);
  const myFeedback = feedback.find((item) => item.employee_id === focusId);
  const canEdit = focusId === currentUserId;

  return (
    <div className="flex min-h-screen bg-slate-100">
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
          <span className="text-sm">
            {canEdit ? "My workspace" : "Employee scorecard"}
            {ready ? "" : " · loading"}
          </span>
        </div>

        <h1 className="text-2xl font-semibold tracking-tight">
          {selectedId === "all"
            ? currentUserName
            : (selectedProfile?.full_name ?? currentUserName)}
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          {canEdit
            ? "Tasks assigned to you by HR. Update status and add notes."
            : "Read-only view of this person’s assigned work."}
        </p>

        <section className="mt-6 grid grid-cols-3 gap-4">
          {STATUSES.map((status) => (
            <article
              key={status}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold">{status}</p>
                {status === "Completed" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Clock className="h-4 w-4 text-slate-400" />
                )}
              </div>
              <p className="mt-2 text-3xl font-semibold">
                {myTasks.filter((task) => task.status === status).length}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="border-b border-slate-200 px-5 py-4">
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              Assigned tasks
            </h2>
          </div>
          {myTasks.length === 0 ? (
            <p className="px-5 py-8 text-sm text-slate-500">
              No tasks assigned yet.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {myTasks.map((task) => (
                <li key={task.id} className="px-5 py-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-medium text-slate-900">{task.title}</p>
                      <p className="mt-1 text-sm text-slate-600">
                        {task.description}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Due {task.due_date} · {task.priority} · Assigned by{" "}
                        {task.assigned_by}
                      </p>
                    </div>
                    {canEdit ? (
                      <select
                        value={task.status}
                        onChange={(event) =>
                          updateTaskProgress(
                            task.id,
                            event.target.value as TaskProgressStatus,
                            noteDrafts[task.id] ?? task.progress_notes,
                          )
                        }
                        className="rounded-lg border border-slate-200 px-2 py-1 text-sm"
                      >
                        {STATUSES.map((status) => (
                          <option key={status}>{status}</option>
                        ))}
                      </select>
                    ) : (
                      <span className="text-sm font-medium">{task.status}</span>
                    )}
                  </div>
                  {canEdit ? (
                    <div className="mt-3 flex gap-2">
                      <input
                        value={noteDrafts[task.id] ?? task.progress_notes}
                        onChange={(event) =>
                          setNoteDrafts((current) => ({
                            ...current,
                            [task.id]: event.target.value,
                          }))
                        }
                        placeholder="Progress notes"
                        className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          updateTaskProgress(
                            task.id,
                            task.status,
                            noteDrafts[task.id] ?? task.progress_notes,
                          )
                        }
                        className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white"
                      >
                        Save note
                      </button>
                    </div>
                  ) : task.progress_notes ? (
                    <p className="mt-2 text-sm text-slate-600">
                      {task.progress_notes}
                    </p>
                  ) : null}
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2">
            <Star className="h-4 w-4 text-amber-500" />
            <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
              HR rating & feedback
            </h2>
          </div>
          {myFeedback ? (
            <div className="mt-4">
              <div className="flex gap-1">
                {([1, 2, 3, 4, 5] as const).map((value) => (
                  <Star
                    key={value}
                    className={`h-6 w-6 ${
                      value <= myFeedback.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-slate-300"
                    }`}
                  />
                ))}
              </div>
              <p className="mt-3 text-sm text-slate-700">{myFeedback.comment}</p>
              <p className="mt-2 text-xs text-slate-500">
                From {myFeedback.given_by}
              </p>
            </div>
          ) : (
            <p className="mt-3 text-sm text-slate-600">
              HR has not published a rating for this person yet.
            </p>
          )}
        </section>
      </main>
    </div>
  );
}

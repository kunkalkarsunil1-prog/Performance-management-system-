"use client";

import { useState, type FormEvent } from "react";
import {
  CheckCircle2,
  Clock,
  PlusCircle,
  Star,
  UserCheck,
} from "lucide-react";
import { DEMO_PROFILES } from "@/data/demoEmployees";
import {
  assignTask,
  employeeName,
  upsertFeedback,
} from "@/lib/pmsStore";
import { usePmsStore } from "@/lib/usePmsStore";
import type { Rating, TaskPriority } from "@/types/pms";

const PRIORITIES: TaskPriority[] = ["Low", "Medium", "High"];

export function HRActionCenter({
  selectedId,
  onSelect,
  actorName,
}: {
  selectedId: string;
  onSelect: (id: string) => void;
  actorName: string;
}) {
  const { tasks, ready } = usePmsStore();
  const selected = DEMO_PROFILES.find((profile) => profile.id === selectedId);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("2026-09-30");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [rating, setRating] = useState<Rating>(4);
  const [comment, setComment] = useState("");
  const [message, setMessage] = useState("");

  function submitTask(event: FormEvent) {
    event.preventDefault();
    if (!title.trim()) {
      return;
    }
    assignTask({
      employee_id: selectedId,
      title,
      description,
      due_date: dueDate,
      priority,
      assigned_by: actorName,
    });
    setTitle("");
    setDescription("");
    setMessage(`Task assigned to ${selected?.full_name}.`);
  }

  function submitFeedback(event: FormEvent) {
    event.preventDefault();
    upsertFeedback({
      employee_id: selectedId,
      rating,
      comment,
      given_by: actorName,
    });
    setMessage(`Feedback saved for ${selected?.full_name}.`);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-6">
        <form
          onSubmit={submitTask}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-slate-800">
            <PlusCircle className="h-5 w-5" />
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              Assign task / goal
            </h3>
          </div>
          <label className="mt-4 block text-sm">
            <span className="text-slate-600">Employee</span>
            <select
              value={selectedId}
              onChange={(event) => onSelect(event.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            >
              {DEMO_PROFILES.map((profile) => (
                <option key={profile.id} value={profile.id}>
                  {profile.full_name} · {profile.department}
                </option>
              ))}
            </select>
          </label>
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">Title</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              required
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              placeholder="Q3 reliability goal"
            />
          </label>
          <label className="mt-3 block text-sm">
            <span className="text-slate-600">Description</span>
            <textarea
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              rows={3}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
            />
          </label>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <label className="text-sm">
              <span className="text-slate-600">Due date</span>
              <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              />
            </label>
            <label className="text-sm">
              <span className="text-slate-600">Priority</span>
              <select
                value={priority}
                onChange={(event) =>
                  setPriority(event.target.value as TaskPriority)
                }
                className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              >
                {PRIORITIES.map((item) => (
                  <option key={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="submit"
            className="mt-4 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"
          >
            Assign to {selected?.full_name}
          </button>
        </form>

        <form
          onSubmit={submitFeedback}
          className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
        >
          <div className="flex items-center gap-2 text-slate-800">
            <Star className="h-5 w-5" />
            <h3 className="text-sm font-semibold uppercase tracking-wide">
              Performance rating & feedback
            </h3>
          </div>
          <p className="mt-2 text-sm text-slate-600">
            For {selected?.full_name}
          </p>
          <div className="mt-4 flex gap-1">
            {([1, 2, 3, 4, 5] as Rating[]).map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                className="p-1"
                aria-label={`${value} stars`}
              >
                <Star
                  className={`h-7 w-7 ${
                    value <= rating
                      ? "fill-amber-400 text-amber-400"
                      : "text-slate-300"
                  }`}
                />
              </button>
            ))}
          </div>
          <label className="mt-4 block text-sm">
            <span className="text-slate-600">Feedback</span>
            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              rows={5}
              className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2"
              placeholder="Write direct comments for this employee"
            />
          </label>
          <button
            type="submit"
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-700 py-2 text-sm font-semibold text-white"
          >
            <UserCheck className="h-4 w-4" />
            Save rating
          </button>
        </form>
      </div>

      {message ? (
        <p className="text-sm text-emerald-700">{message}</p>
      ) : null}

      <section className="rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center gap-2 border-b border-slate-200 px-5 py-4">
          <Clock className="h-4 w-4 text-slate-500" />
          <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Live assigned tasks
          </h3>
          <span className="text-xs text-slate-400">
            {ready ? `${tasks.length} tasks` : "Loading…"}
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">Employee</th>
                <th className="px-4 py-3 font-medium">Task</th>
                <th className="px-4 py-3 font-medium">Due</th>
                <th className="px-4 py-3 font-medium">Priority</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Notes</th>
              </tr>
            </thead>
            <tbody>
              {tasks.map((task) => (
                <tr key={task.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium">
                    {employeeName(task.employee_id)}
                  </td>
                  <td className="px-4 py-3">
                    <p>{task.title}</p>
                    <p className="text-xs text-slate-500">{task.description}</p>
                  </td>
                  <td className="px-4 py-3">{task.due_date}</td>
                  <td className="px-4 py-3">{task.priority}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                        task.status === "Completed"
                          ? "bg-emerald-50 text-emerald-800"
                          : task.status === "In Progress"
                            ? "bg-amber-50 text-amber-800"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {task.status === "Completed" ? (
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      ) : (
                        <Clock className="h-3.5 w-3.5" />
                      )}
                      {task.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {task.progress_notes || "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

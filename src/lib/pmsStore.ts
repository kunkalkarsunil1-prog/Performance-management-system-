import { DEMO_PROFILES } from "@/data/demoEmployees";
import type {
  AssignedTask,
  HrFeedback,
  PmsStoreState,
  Rating,
  TaskPriority,
  TaskProgressStatus,
} from "@/types/pms";

export const PMS_STORE_KEY = "pms-interactive-store-v1";
export const PMS_STORE_EVENT = "pms-store-changed";

const SEED: PmsStoreState = {
  tasks: [
    {
      id: "task-01",
      employee_id: "emp-06",
      title: "Ship Q3 API reliability work",
      description: "Bring p95 latency under 200ms on core endpoints.",
      due_date: "2026-09-15",
      priority: "High",
      status: "In Progress",
      progress_notes: "Caching layer is in review.",
      assigned_by: "Amira Hassan",
      updated_at: "2026-08-20T10:00:00.000Z",
    },
    {
      id: "task-02",
      employee_id: "emp-06",
      title: "Write incident follow-up notes",
      description: "Document the August outage and prevention steps.",
      due_date: "2026-09-05",
      priority: "Medium",
      status: "Not Started",
      progress_notes: "",
      assigned_by: "Amira Hassan",
      updated_at: "2026-08-22T09:00:00.000Z",
    },
    {
      id: "task-03",
      employee_id: "emp-09",
      title: "Finish design-system rollout",
      description: "Migrate remaining screens to shared components.",
      due_date: "2026-09-30",
      priority: "High",
      status: "Completed",
      progress_notes: "Rolled out last Thursday.",
      assigned_by: "Amira Hassan",
      updated_at: "2026-08-18T16:00:00.000Z",
    },
    {
      id: "task-04",
      employee_id: "emp-20",
      title: "Draft Q3 campaign brief",
      description: "Align product launch copy with Marketing.",
      due_date: "2026-09-12",
      priority: "Low",
      status: "In Progress",
      progress_notes: "Waiting on brand review.",
      assigned_by: "Amira Hassan",
      updated_at: "2026-08-21T12:00:00.000Z",
    },
  ],
  feedback: [
    {
      employee_id: "emp-06",
      rating: 4,
      comment: "Strong delivery on latency work. Keep documenting trade-offs.",
      given_by: "Amira Hassan",
      updated_at: "2026-08-19T11:00:00.000Z",
    },
  ],
};

export function employeeName(id: string) {
  return DEMO_PROFILES.find((profile) => profile.id === id)?.full_name ?? id;
}

export function readPmsStore(): PmsStoreState {
  if (typeof window === "undefined") {
    return SEED;
  }
  try {
    const raw = window.localStorage.getItem(PMS_STORE_KEY);
    if (!raw) {
      window.localStorage.setItem(PMS_STORE_KEY, JSON.stringify(SEED));
      return SEED;
    }
    const parsed = JSON.parse(raw) as PmsStoreState;
    if (!Array.isArray(parsed.tasks) || !Array.isArray(parsed.feedback)) {
      return SEED;
    }
    return parsed;
  } catch {
    return SEED;
  }
}

function writePmsStore(next: PmsStoreState) {
  window.localStorage.setItem(PMS_STORE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event(PMS_STORE_EVENT));
}

export function assignTask(input: {
  employee_id: string;
  title: string;
  description: string;
  due_date: string;
  priority: TaskPriority;
  assigned_by: string;
}) {
  const state = readPmsStore();
  const task: AssignedTask = {
    id: `task-${crypto.randomUUID()}`,
    employee_id: input.employee_id,
    title: input.title.trim(),
    description: input.description.trim(),
    due_date: input.due_date,
    priority: input.priority,
    status: "Not Started",
    progress_notes: "",
    assigned_by: input.assigned_by,
    updated_at: new Date().toISOString(),
  };
  writePmsStore({ ...state, tasks: [task, ...state.tasks] });
}

export function updateTaskProgress(
  taskId: string,
  status: TaskProgressStatus,
  progress_notes: string,
) {
  const state = readPmsStore();
  writePmsStore({
    ...state,
    tasks: state.tasks.map((task) =>
      task.id === taskId
        ? {
            ...task,
            status,
            progress_notes: progress_notes.trim(),
            updated_at: new Date().toISOString(),
          }
        : task,
    ),
  });
}

export function upsertFeedback(input: {
  employee_id: string;
  rating: Rating;
  comment: string;
  given_by: string;
}) {
  const state = readPmsStore();
  const next: HrFeedback = {
    employee_id: input.employee_id,
    rating: input.rating,
    comment: input.comment.trim(),
    given_by: input.given_by,
    updated_at: new Date().toISOString(),
  };
  const without = state.feedback.filter(
    (item) => item.employee_id !== input.employee_id,
  );
  writePmsStore({ ...state, feedback: [next, ...without] });
}

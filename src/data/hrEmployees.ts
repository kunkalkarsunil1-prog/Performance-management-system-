import type { UserRole } from "@/types/pms";
import { DEMO_PROFILES, getManagerName } from "@/data/demoEmployees";

export type ReviewStage =
  | "Self-Appraisal Pending"
  | "Manager Review Pending"
  | "Completed";

export type DepartmentFilter = "All" | "Engineering" | "Marketing";

export interface HREmployeeRow {
  id: string;
  name: string;
  role: UserRole;
  department: string;
  managerName: string;
  goalsCompleted: number;
  goalsTotal: number;
  reviewStatus: ReviewStage;
}

export const REVIEW_CYCLE_NAME = "Q3 2026 Appraisal Cycle";

const REVIEW_BY_INDEX: ReviewStage[] = [
  "Completed",
  "Completed",
  "Manager Review Pending",
  "Completed",
  "Self-Appraisal Pending",
  "Completed",
  "Manager Review Pending",
  "Completed",
  "Completed",
  "Completed",
  "Completed",
  "Manager Review Pending",
  "Self-Appraisal Pending",
  "Completed",
  "Completed",
  "Self-Appraisal Pending",
  "Manager Review Pending",
  "Completed",
  "Completed",
  "Self-Appraisal Pending",
];

const GOAL_PROGRESS: [number, number][] = [
  [3, 3],
  [2, 3],
  [1, 2],
  [2, 3],
  [0, 2],
  [2, 3],
  [1, 3],
  [3, 3],
  [2, 2],
  [1, 2],
  [2, 3],
  [1, 3],
  [0, 2],
  [2, 3],
  [3, 3],
  [1, 2],
  [1, 3],
  [2, 2],
  [2, 3],
  [0, 2],
];

export const HR_EMPLOYEES: HREmployeeRow[] = DEMO_PROFILES.map(
  (profile, index) => {
    const [goalsCompleted, goalsTotal] = GOAL_PROGRESS[index] ?? [0, 0];
    return {
      id: profile.id,
      name: profile.full_name,
      role: profile.role,
      department: profile.department,
      managerName: getManagerName(profile),
      goalsCompleted,
      goalsTotal,
      reviewStatus: REVIEW_BY_INDEX[index] ?? "Self-Appraisal Pending",
    };
  },
);

export function reviewStageCounts(rows: HREmployeeRow[]) {
  return {
    selfPending: rows.filter((r) => r.reviewStatus === "Self-Appraisal Pending")
      .length,
    managerPending: rows.filter(
      (r) => r.reviewStatus === "Manager Review Pending",
    ).length,
    completed: rows.filter((r) => r.reviewStatus === "Completed").length,
  };
}

export type GoalStatus = "Not Started" | "In Progress" | "Achieved";

export type ApprovalStatus = "Pending" | "Approved" | "Rejected";

export type UserRole = "Employee" | "Manager";

export type Rating = 1 | 2 | 3 | 4 | 5;

export type AppraisalStatus =
  | "Draft"
  | "Self Assessment Submitted"
  | "Manager Review"
  | "Completed";

export interface Goal {
  id: string;
  user_id: string;
  title: string;
  description: string;
  status: GoalStatus;
  approval_status: ApprovalStatus;
  created_at: string;
}

export interface Appraisal {
  id: string;
  cycle_id: string;
  employee_id: string;
  self_rating: Rating;
  self_feedback: string;
  manager_rating: Rating | null;
  manager_feedback: string | null;
  status: AppraisalStatus;
  updated_at: string;
}

export interface Profile {
  id: string;
  auth_user_id: string;
  full_name: string;
  email: string;
  role: UserRole;
  department: string;
  manager_id: string | null;
}

export type TaskPriority = "Low" | "Medium" | "High";

export type TaskProgressStatus = "Not Started" | "In Progress" | "Completed";

export interface AssignedTask {
  id: string;
  employee_id: string;
  title: string;
  description: string;
  due_date: string;
  priority: TaskPriority;
  status: TaskProgressStatus;
  progress_notes: string;
  assigned_by: string;
  updated_at: string;
}

export interface HrFeedback {
  employee_id: string;
  rating: Rating;
  comment: string;
  given_by: string;
  updated_at: string;
}

export interface PmsStoreState {
  tasks: AssignedTask[];
  feedback: HrFeedback[];
}

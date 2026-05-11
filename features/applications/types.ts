export type ApplicationStatus =
  | "applied"
  | "interview"
  | "task"
  | "offer"
  | "rejected";

export type JobApplication = {
  id: string;
  company: string;
  role: string;
  location: string;
  status: ApplicationStatus;
  appliedDate: string;
  notes: string;
};

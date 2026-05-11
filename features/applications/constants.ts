import type { ApplicationStatus, JobApplication } from "./types";

export const APPLICATION_STATUSES: {
  label: string;
  value: ApplicationStatus;
}[] = [
  { label: "Applied", value: "applied" },
  { label: "Interview", value: "interview" },
  { label: "Task", value: "task" },
  { label: "Offer", value: "offer" },
  { label: "Rejected", value: "rejected" },
];

export const STATUS_STYLES: Record<ApplicationStatus, string> = {
  applied: "bg-sky-50 text-sky-700 ring-sky-200",
  interview: "bg-violet-50 text-violet-700 ring-violet-200",
  task: "bg-amber-50 text-amber-800 ring-amber-200",
  offer: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  rejected: "bg-rose-50 text-rose-700 ring-rose-200",
};

export const SAMPLE_APPLICATIONS: JobApplication[] = [
  {
    id: "1",
    company: "Northstar Labs",
    role: "Frontend Engineer",
    location: "Remote",
    status: "interview",
    appliedDate: "May 7, 2026",
    notes: "Screen scheduled with the hiring manager.",
  },
  {
    id: "2",
    company: "BrightPath Health",
    role: "React Developer",
    location: "Boston, MA",
    status: "task",
    appliedDate: "May 3, 2026",
    notes: "Take-home task due later this week.",
  },
  {
    id: "3",
    company: "Cedar Finance",
    role: "Product Engineer",
    location: "New York, NY",
    status: "applied",
    appliedDate: "April 29, 2026",
    notes: "Application submitted through company careers page.",
  },
];

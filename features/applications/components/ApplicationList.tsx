import { EmptyState } from "@/components/ui/EmptyState";
import type { JobApplication } from "../types";
import { ApplicationCard } from "./ApplicationCard";

type ApplicationListProps = {
  applications: JobApplication[];
};

export function ApplicationList({ applications }: ApplicationListProps) {
  if (applications.length === 0) {
    return (
      <EmptyState
        title="No applications match this filter"
        description="Try another status or add a new application once the form is connected."
      />
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {applications.map((application) => (
        <ApplicationCard application={application} key={application.id} />
      ))}
    </div>
  );
}

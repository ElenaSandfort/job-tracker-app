import { Button } from "@/components/ui/Button";
import { APPLICATION_STATUSES } from "../constants";

export function ApplicationFilters() {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 xl:pb-0">
      <Button className="shrink-0" variant="primary">
        All
      </Button>
      {APPLICATION_STATUSES.map((status) => (
        <Button className="shrink-0" key={status.value} variant="secondary">
          {status.label}
        </Button>
      ))}
    </div>
  );
}

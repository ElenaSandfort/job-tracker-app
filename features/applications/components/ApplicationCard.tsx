import { STATUS_STYLES } from "../constants";
import type { JobApplication } from "../types";

type ApplicationCardProps = {
  application: JobApplication;
};

export function ApplicationCard({ application }: ApplicationCardProps) {
  return (
    <article className="flex min-h-56 flex-col justify-between rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-base font-semibold text-stone-950">
              {application.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-stone-600">
              {application.company}
            </p>
          </div>
          <span
            className={[
              "shrink-0 rounded-full px-2.5 py-1 text-xs font-medium capitalize ring-1",
              STATUS_STYLES[application.status],
            ].join(" ")}
          >
            {application.status}
          </span>
        </div>

        <dl className="mt-5 grid gap-3 text-sm">
          <div>
            <dt className="text-stone-500">Location</dt>
            <dd className="mt-1 font-medium text-stone-900">
              {application.location}
            </dd>
          </div>
          <div>
            <dt className="text-stone-500">Applied</dt>
            <dd className="mt-1 font-medium text-stone-900">
              {application.appliedDate}
            </dd>
          </div>
        </dl>
      </div>

      <p className="mt-5 rounded-md bg-stone-50 p-3 text-sm leading-6 text-stone-600">
        {application.notes}
      </p>
    </article>
  );
}

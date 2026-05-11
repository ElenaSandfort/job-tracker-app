import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import { APPLICATION_STATUSES } from "../constants";

export function ApplicationForm() {
  return (
    <form className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
      <div>
        <h2 className="text-lg font-semibold">Add application</h2>
        <p className="mt-1 text-sm leading-6 text-stone-500">
          Capture the basic details before wiring up saved state.
        </p>
      </div>

      <div className="mt-5 grid gap-4">
        <Input label="Company" name="company" placeholder="Acme Inc." />
        <Input label="Role" name="role" placeholder="Frontend Engineer" />
        <Input label="Location" name="location" placeholder="Remote" />
        <Select
          label="Status"
          name="status"
          options={APPLICATION_STATUSES}
          defaultValue="applied"
        />
        <label className="grid gap-2 text-sm font-medium text-stone-800">
          <span>Notes</span>
          <textarea
            name="notes"
            placeholder="Recruiter name, next step, or follow-up date"
            rows={4}
            className="resize-none rounded-md border border-stone-200 bg-white px-3 py-2 text-sm text-stone-950 shadow-sm placeholder:text-stone-400 focus:border-stone-400 focus:outline-none focus:ring-4 focus:ring-stone-200/70"
          />
        </label>
      </div>

      <Button className="mt-5 w-full">Add application</Button>
    </form>
  );
}

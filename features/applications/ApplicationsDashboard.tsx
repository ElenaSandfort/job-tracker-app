import { EmptyState } from "@/components/ui/EmptyState";
import { ApplicationFilters } from "./components/ApplicationFilters";
import { ApplicationForm } from "./components/ApplicationForm";
import { ApplicationList } from "./components/ApplicationList";
import { SAMPLE_APPLICATIONS } from "./constants";

export function ApplicationsDashboard() {
  return (
    <main className="min-h-screen bg-stone-100 text-stone-950">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        <header className="flex flex-col gap-4 border-b border-stone-200 pb-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-stone-500">
              Job application tracker
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-normal text-stone-950 sm:text-4xl">
              Keep your search organized
            </h1>
          </div>
          <div className="grid grid-cols-3 gap-3 text-sm sm:w-80">
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-2xl font-semibold">12</p>
              <p className="mt-1 text-stone-500">Tracked</p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-2xl font-semibold">4</p>
              <p className="mt-1 text-stone-500">Active</p>
            </div>
            <div className="rounded-lg border border-stone-200 bg-white p-3">
              <p className="text-2xl font-semibold">2</p>
              <p className="mt-1 text-stone-500">This week</p>
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[minmax(280px,380px)_1fr] lg:items-start">
          <aside className="grid gap-6">
            <ApplicationForm />
            <EmptyState
              title="No saved applications yet"
              description="When the tracker is connected to state, new applications will appear in the list automatically."
            />
          </aside>

          <section className="grid gap-4">
            <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
              <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Applications</h2>
                  <p className="mt-1 text-sm text-stone-500">
                    Static sample cards showing the planned list layout.
                  </p>
                </div>
                <ApplicationFilters />
              </div>
            </div>

            <ApplicationList applications={SAMPLE_APPLICATIONS} />
          </section>
        </div>
      </div>
    </main>
  );
}

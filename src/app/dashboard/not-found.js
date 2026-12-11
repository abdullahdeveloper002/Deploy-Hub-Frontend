import NotFoundMessage from "@/shared/components/NotFoundMessage";

// A wrong address inside the dashboard: the sidebar and header stay.
export default function DashboardNotFound() {
  return (
    <div className="flex min-h-[calc(100dvh-3.5rem)] items-center justify-center px-4 py-8 sm:px-6">
      <NotFoundMessage />
    </div>
  );
}

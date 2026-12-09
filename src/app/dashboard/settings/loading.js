import { Container, Skeleton } from "@/shared/components/ui/layout";

// Shown while Settings loads, in the same shape as the page (without this,
// the Overview placeholder from app/dashboard/loading.js would show).
export default function SettingsLoading() {
  return (
    <div aria-busy="true" aria-label="Loading">
      <Container className="pt-6 sm:pt-8">
        <Skeleton className="h-8 w-32" />
      </Container>
      <Container className="py-6">
        <div className="divide-y divide-border border-t border-border">
          {["h-[15rem]", "h-[9.25rem]", "h-[5.125rem]"].map((height) => (
            <div key={height} className="grid grid-cols-1 gap-4 py-8 xl:grid-cols-[16.25rem_minmax(0,1fr)] xl:gap-10 2xl:grid-cols-[21.25rem_minmax(0,1fr)]">
              <Skeleton className="h-4 w-28" />
              <Skeleton className={`rounded-lg ${height}`} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}

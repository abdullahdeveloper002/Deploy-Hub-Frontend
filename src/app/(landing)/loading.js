import { Skeleton } from "@/shared/components/ui/layout";

// Shown on the home page while it finds out whether you are logged in (that
// decides which buttons it shows). Same shape as the page: the floating bar,
// the headline, the two buttons and the product picture.
export default function HomeLoading() {
  return (
    <div aria-busy="true" aria-label="Loading" className="flex flex-1 flex-col">
      <div className="mt-3 px-3 sm:px-5">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border border-border bg-surface/90 pl-6 pr-3 shadow-xs">
          <Skeleton className="h-5 w-28" />
          <div className="flex items-center gap-2">
            <Skeleton className="size-10" />
            <Skeleton className="h-8 w-20" />
            <Skeleton className="h-8 w-20" />
          </div>
        </div>
      </div>

      <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-5 pb-20 pt-14 sm:px-8 sm:pt-20">
        <Skeleton className="h-12 w-full max-w-3xl sm:h-16 lg:h-[4.5rem]" />
        <Skeleton className="mt-3 h-12 w-3/4 max-w-xl sm:h-16 lg:h-[4.5rem]" />
        <Skeleton className="mt-6 h-5 w-full max-w-xl" />
        <Skeleton className="mt-2 h-5 w-2/3 max-w-sm" />
        <div className="mt-8 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <Skeleton className="h-12 w-full sm:w-44" />
          <Skeleton className="h-12 w-full sm:w-56" />
        </div>
        <Skeleton className="mt-14 h-[20rem] w-full rounded-xl sm:h-[26rem]" />
      </div>
    </div>
  );
}

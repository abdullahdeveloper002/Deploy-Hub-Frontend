import { Lock } from "lucide-react";

// The lock shown next to private repositories.
export default function PrivateIcon({ className = "text-fg-subtle" }) {
  return (
    <span className={`flex shrink-0 items-center ${className}`} title="Private repository">
      <Lock className="size-3.5" />
      <span className="sr-only">Private</span>
    </span>
  );
}

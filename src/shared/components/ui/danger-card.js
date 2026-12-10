import { Trash2 } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardHeader } from "@/shared/components/ui/card";

// The last card of a settings screen: deleting something for good. The button
// opens a confirmation; pass that <ConfirmDialog> as children.
export default function DangerCard({ id, title, description, buttonLabel, onClick, disabled, children }) {
  return (
    <Card danger aria-labelledby={id}>
      <CardHeader id={id} title={title} description={description} className="border-danger/40!" />
      <div className="flex flex-wrap items-center justify-between gap-3 bg-danger/5 px-6 py-3">
        <p className="text-sm text-fg-muted">This can&apos;t be undone.</p>
        <Button variant="danger" size="sm" onClick={onClick} disabled={disabled}>
          <Trash2 />
          {buttonLabel}
        </Button>
      </div>
      {children}
    </Card>
  );
}

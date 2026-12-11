import { Card, CardHeader } from "@/shared/components/ui/card";

// One card of the Settings page.
export default function SettingsSection({ id, title, description, action, children }) {
  return (
    <Card aria-labelledby={`${id}-title`}>
      <CardHeader id={`${id}-title`} title={title} description={description} action={action} />
      {children}
    </Card>
  );
}

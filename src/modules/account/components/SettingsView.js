import AppearanceCard from "@/modules/account/components/AppearanceCard";
import ProgressCard from "@/modules/account/components/ProgressCard";
import { Container, PageHeader } from "@/shared/components/ui/layout";

export default function SettingsView() {
  return (
    <>
      <PageHeader title="Settings" />

      <Container className="py-6">
        <div className="flex max-w-3xl flex-col gap-6">
          <AppearanceCard />
          <ProgressCard />
        </div>
      </Container>
    </>
  );
}

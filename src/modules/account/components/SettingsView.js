import AppearanceCard from "@/modules/account/components/AppearanceCard";
import InstallCard from "@/modules/account/components/InstallCard";
import OfflineCard from "@/modules/account/components/OfflineCard";
import ProgressCard from "@/modules/account/components/ProgressCard";
import { Container, PageHeader } from "@/shared/components/ui/layout";

export default function SettingsView() {
  return (
    <>
      <PageHeader title="Settings" />

      <Container className="py-6">
        {/* Fills the width on wide screens: progress is the main card, the theme sits beside it. */}
        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
          {/* A box of its own: the card and its dialog stay one grid cell. */}
          <div className="min-w-0">
            <ProgressCard />
          </div>
          <div className="grid min-w-0 gap-6">
            <AppearanceCard />
            <InstallCard />
            <OfflineCard />
          </div>
        </div>
      </Container>
    </>
  );
}

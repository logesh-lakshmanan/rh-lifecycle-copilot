import { PageHeader } from "@/components/common/PageHeader";
import { SettingsForms } from "@/components/settings/SettingsForms";

export default function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Administration"
        title="Settings"
        description="Configure organization preferences and notification defaults"
      />
      <SettingsForms />
    </>
  );
}

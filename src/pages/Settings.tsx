import PlaceholderModule from "../components/layout/PlaceholderModule";

// NOTE: no equivalent page for Settings exists in the old Frontend-Tasks
// project either - same as Reports.tsx, this is a reasonable guess, not a
// ported page
export default function Settings() {
  return (
    <PlaceholderModule
      icon="⚙️"
      title="Settings"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Company profile and branding",
        "User roles and permissions",
        "Notification preferences",
        "Connected integrations",
      ]}
      accentColor="#6366f1"
      accentBg="#e0e4ff"
    />
  );
}
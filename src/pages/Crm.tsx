import PlaceholderModule from "../components/layout/PlaceholderModule";

export default function Crm() {
  return (
    <PlaceholderModule
      icon="🤝"
      title="CRM"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Track leads and contacts in one place",
        "Move deals through a sales pipeline",
        "Log calls, emails and follow-up notes",
        "Set reminders for upcoming client touchpoints",
      ]}
      accentColor="#ec4899"
      accentBg="#ffe0ef"
    />
  );
}
import PlaceholderModule from "../components/layout/PlaceholderModule";

export default function Finance() {
  return (
    <PlaceholderModule
      icon="💳"
      title="Finance"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Create and track invoices",
        "Log and categorize company expenses",
        "Monthly financial summary reports",
        "Budget vs. actual spend comparisons",
      ]}
      accentColor="#8b5cf6"
      accentBg="#ece0ff"
    />
  );
}
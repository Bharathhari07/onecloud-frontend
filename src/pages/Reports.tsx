import PlaceholderModule from "../components/layout/PlaceholderModule";

// NOTE: unlike Payroll/CRM/Finance, there's no equivalent page for Reports
// anywhere in the old Frontend-Tasks project - this content is a
// reasonable guess at what it might include, not ported from a real source
export default function Reports() {
  return (
    <PlaceholderModule
      icon="📈"
      title="Reports"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Headcount and attrition trends over time",
        "Department-wise attendance summaries",
        "Exportable reports (PDF/CSV)",
        "Custom date-range filtering",
      ]}
      accentColor="#0ea5e9"
      accentBg="#dcf1ff"
    />
  );
}
import PlaceholderModule from "../components/layout/PlaceholderModule";

export default function Payroll() {
  return (
    <PlaceholderModule
      icon="💰"
      title="Payroll"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Monthly salary processing and payslip generation",
        "Tax and deduction breakdowns per employee",
        "Download past payslips and payment history",
        "Bank transfer and disbursement tracking",
      ]}
      accentColor="#f59e0b"
      accentBg="#ffefcf"
    />
  );
}
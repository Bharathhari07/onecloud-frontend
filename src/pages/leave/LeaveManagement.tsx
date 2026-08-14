import PlaceholderModule from "../../components/layout/PlaceholderModule";

export default function LeaveManagement() {
  return (
    <PlaceholderModule
      icon="🌴"
      title="Leave Management"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Submit leave requests with automatically calculated total days",
        "Choose a leave type: Casual, Sick, Earned, or Maternity",
        "Approve, reject, or cancel pending requests",
        "Track status with color-coded badges (Pending / Approved / Rejected)",
      ]}
      accentColor="#10b981"
      accentBg="#d9f7e9"
    />
  );
}
import PlaceholderModule from "../../components/layout/PlaceholderModule";

// converted to a "coming soon" placeholder to match Payroll/CRM/Finance's
// visual style - the fully working version (search, summary cards, status
// table) still exists in components/attendance/ and can be swapped back in
// by reverting this file, nothing was deleted
export default function Attendance() {
  return (
    <PlaceholderModule
      icon="🕒"
      title="Attendance"
      description="This section is under construction. Here's what it will include once built out:"
      features={[
        "Mark attendance as Present, Absent, Half Day, or Work From Home",
        "Prevent duplicate attendance entries for the same employee, same day",
        "Search and filter by employee name, ID, or department",
        "Daily summary stats (Present / Absent / Half Day / WFH counts)",
      ]}
      accentColor="#0ea5e9"
      accentBg="#dcf1ff"
    />
  );
}
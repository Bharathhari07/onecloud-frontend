// placeholder page for /profile - this is the logged-in user's OWN account
// page, which is different from Employee Details (/employees/:id, built in
// Task 6). Nothing in the task brief defines this page's content yet
export default function Profile() {
  return (
    <div>
      <h2 style={{ color: "#0b2a4a", marginBottom: 8 }}>My Profile</h2>
      <p style={{ color: "#5b6472" }}>
        Account settings aren't part of the current task list yet - this page is a placeholder
        so the /profile route (from the routing brief) is navigable.
      </p>
    </div>
  );
}
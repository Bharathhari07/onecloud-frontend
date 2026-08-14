import { Outlet } from "react-router-dom";

// public pages (Landing, Login, Register) each already have their own full
// page styling and don't share a sidebar/header, so this layout is
// intentionally just a pass-through - it exists mainly to group these
// routes together and match the folder structure's layouts/ convention
export default function PublicLayout() {
  return <Outlet />;
}
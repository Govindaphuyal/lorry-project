import { Outlet } from "react-router-dom";
import Navbar from "./component/Navbar";

export default function AdminLayout() {
  return (
    <>
      <Navbar />
      <div className="p-4">
        <Outlet />
      </div>
    </>
  );
}
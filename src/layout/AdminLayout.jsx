import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import SideBar from "../components/SideBar";

function AdminLayout() {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="admin-layout">
      <SideBar />
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;

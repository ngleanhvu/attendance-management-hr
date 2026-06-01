// src/layouts/MainLayout.tsx
import { Box, Toolbar } from "@mui/material";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import EmployeeSidebar from "../components/EmployeeSidebar";
import { useAuth } from "../context/AuthContext";

const MainLayout = () => {
  const { user } = useAuth();
  const isHR = user?.role === "Nhân viên nhân sự";

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", backgroundColor: "#f5f5f5" }}>
      {isHR ? <Sidebar /> : <EmployeeSidebar />}

      <Box component="main" sx={{ flexGrow: 1, p: 3 }}>
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  );
};

export default MainLayout;
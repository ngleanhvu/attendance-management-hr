import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import ApartmentIcon from "@mui/icons-material/Apartment";
import PeopleIcon from "@mui/icons-material/People";
import DescriptionIcon from "@mui/icons-material/Description";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";
import ScheduleIcon from "@mui/icons-material/Schedule";
import DashboardIcon from "@mui/icons-material/Dashboard";
import { useNavigate } from "react-router-dom";

const drawerWidth = 250;

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const menuItems = [
    { text: "Phòng ban", icon: <ApartmentIcon />, path: "/departments" },
    { text: "Chức vụ", icon: <DashboardIcon />, path: "/positions" },
    { text: "Nhân viên", icon: <PeopleIcon />, path: "/employees" },
    { text: "Hợp đồng", icon: <DescriptionIcon />, path: "/contracts" },
    { text: "Chấm công", icon: <ScheduleIcon />, path: "/attendances" },
    { text: "Nghỉ phép", icon: <EventAvailableIcon />, path: "/leave-requests" },
    { text: "Nghỉ lễ", icon: <EventAvailableIcon />, path: "/holidays" },
    { text: "Tăng ca", icon: <AccessTimeIcon />, path: "/overtimes" },
    { text: "Tính lương", icon: <AttachMoneyIcon />, path: "/payrolls" },
  ];

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          background: "#1976d2",
          color: "#fff",
          borderRight: "1px solid rgba(255,255,255,0.1)",
        },
      }}
    >
      <Toolbar />

      {/* HEADER */}
      <Box sx={{ p: 3, textAlign: "center" }}>
        <Typography variant="h5" fontWeight="bold" gutterBottom>
          HR Management
        </Typography>
        <Typography variant="body2" sx={{ opacity: 0.8 }}>
          Welcome
        </Typography>
      </Box>

      <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />

      {/* MENU */}
      <List>
        {menuItems.map((item) => {
          return (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  color: "#fff",
                  backgroundColor: "transparent",
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.2)" },
                  borderRadius: 2,
                  my: 0.5,
                  mx: 1,
                }}
              >
                <ListItemIcon sx={{ color: "#fff" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>
    </Drawer>
  );
};

export default Sidebar;
// src/components/EmployeeSidebar.tsx
import React from "react";
import {
    Drawer, List, ListItem, ListItemButton, ListItemIcon,
    ListItemText, Toolbar, Typography, Box, Divider,
} from "@mui/material";
import EventAvailableIcon from "@mui/icons-material/EventAvailable";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import ScheduleIcon from "@mui/icons-material/Schedule";
import { useNavigate } from "react-router-dom";

const drawerWidth = 250;

const EmployeeSidebar: React.FC = () => {
    const navigate = useNavigate();

    const menuItems = [
        { text: "Chấm công", icon: <ScheduleIcon />, path: "/employees/attendances" },
        { text: "Nghỉ phép", icon: <EventAvailableIcon />, path: "/employees/leave-requests" },
        { text: "Tăng ca", icon: <AccessTimeIcon />, path: "/employees/overtimes" },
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
                    background: "#2e7d32", // màu xanh lá cho employee
                    color: "#fff",
                    borderRight: "1px solid rgba(255,255,255,0.1)",
                },
            }}
        >
            <Toolbar />
            <Box sx={{ p: 3, textAlign: "center" }}>
                <Typography variant="h5" fontWeight="bold" gutterBottom>
                    HR Portal
                </Typography>
                <Typography variant="body2" sx={{ opacity: 0.8 }}>
                    Employee
                </Typography>
            </Box>
            <Divider sx={{ borderColor: "rgba(255,255,255,0.2)" }} />
            <List>
                {menuItems.map((item) => (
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
                ))}
            </List>
        </Drawer>
    );
};

export default EmployeeSidebar;
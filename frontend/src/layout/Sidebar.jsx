
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Tooltip,
} from "@mui/material";
import { PeopleAlt, School, Person } from "@mui/icons-material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import { Link, useLocation, useNavigate } from "react-router-dom";
import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import LogoutIcon from "@mui/icons-material/Logout";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import SecurityIcon from "@mui/icons-material/Security";
import Category from '@mui/icons-material/Category';



const Sidebar = ({ open, onClose, collapsed }) => {
  const { usuario } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const drawerWidth = collapsed ? 70 : 240;


  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("usuario");
    navigate("/login");
  };

  const menuItems = [
    // Definición de los elementos del menú
    { text: "Dashboard", path: "/", icon: <DashboardIcon /> },
    { text: "Usuarios", path: "/usuarios", icon: <PeopleIcon />, roles: [1] },
   { text: "Permisos", path: "/permisos", icon: <SecurityIcon />, roles: [1] },
    { text: "Asignar Permisos", path: "/asignar-permisos", icon: <SecurityIcon />, roles: [1] },
    { text: "Roles", path: "/roles", icon: <AdminPanelSettingsIcon /> },
    { text: "Perfil", path: "/perfil", icon: <PersonIcon /> },
    { text: "Estudiantes", path: "/estudiantes", icon: <PeopleAlt /> },
     { text: "Profesores", path: "/profesores", icon: <Person /> },
    { text: "Cursos", path: "/cursos", icon: <School /> },
   { text: "Asignaturas", path: "/asignaturas", icon: <School /> },
    { text: "Gestion Academica", path: "/gestion-academica", icon: <School /> },
    { text: "Tipo Evaluacion", path: "/tipo-evaluacion", icon: <School /> },
    { text: "Modalidades", path: "/modalidades", icon: <Category /> }
  ];
  const filteredMenuItems = usuario
    ? menuItems.filter(
        (item) => !item.roles || item.roles.includes(usuario.rol_id)
      )
    : [];

  const drawerContent = (
    <Box
      sx={{
        height: "100%",
        bgcolor: "primary.main",
        color: "#fff",
        display: "flex",
        flexDirection: "column",
        alignItems: collapsed ? "center" : "flex-start",
        px: collapsed ? 0 : 2,
        pt: 2,
      }}
    >
      {/* Título */}
      <Typography
        variant="h6"
        sx={{
          mb: 2,
          color: "#fff",
          fontWeight: "bold",
          fontSize: collapsed ? "1.3rem" : "1.4rem",
          alignSelf: "center",
          textAlign: "center",
        }}
      >
        {collapsed ? "VZ" : "Panel Velzon"}
      </Typography>

      <Divider sx={{ borderColor: "#ffffff33", width: "100%", mb: 1 }} />

      {/* Lista de enlaces */}
      <List sx={{ width: "100%" }}>
        {filteredMenuItems.map((item) => {
          const selected = location.pathname === item.path;
          return (
            <Tooltip
              key={item.text}
              title={collapsed ? item.text : ""}
              placement="right"
              arrow
            >
              <ListItemButton
                component={Link}
                to={item.path}
                selected={selected}
                sx={{
                  justifyContent: collapsed ? "center" : "flex-start",
                  px: collapsed ? 1.5 : 2.5,
                  py: 1,
                  my: 0.5,
                  borderRadius: 1,
                  backgroundColor: selected ? "#ffffff22" : "transparent",
                  "&:hover": {
                    backgroundColor: "#ffffff33",
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 0,
                    mr: collapsed ? 0 : 2,
                    color: "#fff",
                    justifyContent: "center",
                  }}
                >
                  {item.icon}
                </ListItemIcon>

                {!collapsed && (
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: "0.95rem",
                      fontWeight: selected ? "bold" : "normal",
                    }}
                  />
                )}
              </ListItemButton> 
      
            </Tooltip>
          );
        })}



{/* Botón de Cerrar sesión */}
<Tooltip
  title={collapsed ? "Cerrar sesión" : ""}
  placement="right"
  arrow
>
  <ListItemButton
    onClick={handleLogout}
    sx={{
      justifyContent: collapsed ? "center" : "flex-start",
      px: collapsed ? 1.5 : 2.5,
      py: 1,
      my: 0.5,
      borderRadius: 1,
      "&:hover": {
        backgroundColor: "#ffffff33",
      },
    }}
  >
    <ListItemIcon
      sx={{
        minWidth: 0,
        mr: collapsed ? 0 : 2,
        color: "#fff",
        justifyContent: "center",
      }}
    >
      <LogoutIcon />
    </ListItemIcon>

    {!collapsed && (
      <ListItemText
        primary="Cerrar sesión"
        primaryTypographyProps={{
          fontSize: "0.95rem",
        }}
      />
    )}
  </ListItemButton>
</Tooltip>






      </List>
    </Box>
  );

  return (
    <>
      {/* Sidebar para móviles */}
      <Drawer
        variant="temporary"
        open={open}
        onClose={onClose}
        sx={{
          display: { xs: "block", sm: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            backgroundColor: "primary.main",
            color: "#fff",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Sidebar para escritorio */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", sm: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            transition: "width 0.3s",
            overflowX: "hidden",
            backgroundColor: "primary.main",
            color: "#fff",
            boxSizing: "border-box",
          },
        }}
        open
      >
        {drawerContent}
      </Drawer>
    </>
  );
};

export default Sidebar;

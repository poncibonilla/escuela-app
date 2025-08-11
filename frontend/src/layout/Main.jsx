// src/layout/Main.js
import React, { useState } from 'react';
import { Box, CssBaseline, Toolbar } from '@mui/material';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';

const Main = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleDrawer = () => setMobileOpen(!mobileOpen);
  const toggleSidebarCollapse = () => setSidebarCollapsed(!sidebarCollapsed);

  const drawerWidth = sidebarCollapsed ? 70 : 240;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <CssBaseline />

      {/* Header */}
      <Header
        toggleDrawer={toggleDrawer}
        toggleSidebarCollapse={toggleSidebarCollapse}
        collapsed={sidebarCollapsed}
      />

      {/* Sidebar + Main Content */}
      <Box sx={{ display: 'flex', flex: 1 }}>
        <Sidebar
          open={mobileOpen}
          onClose={toggleDrawer}
          collapsed={sidebarCollapsed}
        />

        <Box
          component="main"
          sx={{
            flexGrow: 1,
            p: 3,
            width: {
              xs: '100%',
              sm: `calc(100% - ${drawerWidth}px)`,
            },
            ml: {
              sm: `${drawerWidth}px`,
            },
            transition: 'margin-left 0.3s ease, width 0.3s ease',
          }}
        >
          <Toolbar />
          <Outlet /> {/* Aquí se renderiza Dashboard.jsx u otras rutas hijas */}
        </Box>
      </Box>

      <Footer />
    </Box>
  );
};

export default Main;
// Este componente es el layout principal de la aplicación
// que incluye el Header, Sidebar y Footer.
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Box, Grid, Paper, Typography } from "@mui/material";
import SchoolIcon from "@mui/icons-material/School";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import PersonIcon from "@mui/icons-material/Person";
import BarChart from "../components/charts/BarChart";

const Dashboard = () => {
  const [resumen, setResumen] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3001/api/dashboard/")
      .then((res) => {
        const data = res.data;
         
        const datosResumen = [
          {
            label: "Estudiantes",
            value: data.estudiantes,
            icon: <PeopleAltIcon fontSize="large" />,
            color: "#1976d2",
          },
          {
            label: "Cursos",
            value: data.cursos,
            icon: <SchoolIcon fontSize="large" />,
            color: "#388e3c",
          },
          {
            label: "Profesores",
            value: data.profesores,
            icon: <PersonIcon fontSize="large" />,
            color: "#f57c00",
          },
        ];
        setResumen(datosResumen);
      })
      .catch((err) => {
        console.error("Error al cargar resumen:", err);
      });
  }, []);

  const chartLabels = resumen.map((r) => r.label);
  const chartValues = resumen.map((r) => r.value);

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom align="center">
        Panel de Estadísticas
      </Typography>

      <Grid container columns={12} spacing={3}>
        {resumen.map((item, index) => (
          <Grid
            key={index}
            sx={{
              gridColumn: {
                xs: "span 12", 
                sm: "span 6",  
                md: "span 4", 
              },
            }}
          >
            <Paper
              elevation={3}
              sx={{
                p: 3,
                display: "flex",
                gap: 8,
                alignItems: "center",
                justifyContent: "space-between",
                bgcolor: `${item.color}22`,
              }}
            >
              <Box>
                <Typography variant="h6" color="text.secondary">
                  {item.label}
                </Typography>
                <Typography variant="h4" fontWeight="bold">
                  {item.value}
                </Typography>
              </Box>
              <Box sx={{ color: item.color }}>{item.icon}</Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      <Box sx={{ mt: 5 }}>
        <Typography variant="h5" gutterBottom align="center">
          Distribución general
        </Typography>
        <Paper elevation={3} sx={{ p: 2 }}>
          <BarChart labels={chartLabels} dataValues={chartValues} />
        </Paper>
      </Box>
    </Box>
  );
};

export default Dashboard;

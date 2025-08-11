// src/routes/PrivateRoute.js
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
  const token = localStorage.getItem("token");
  return token ? <Outlet /> : <Navigate to="/login" />;
};

export default PrivateRoute;
// This component checks if a user is authenticated by looking for a token in localStorage.
// If the token exists, it renders the child components (via <Outlet />); otherwise,

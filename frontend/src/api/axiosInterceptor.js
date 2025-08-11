// frontend/src/api/axiosInterceptor.js
import axios from "axios";

axios.interceptors.response.use(
  response => response,
  error => {
    const status = error.response?.status;

    if (status === 401) {
      // Token inválido o expirado
      console.warn("Token expirado o inválido. Redirigiendo al login...");
      localStorage.removeItem("token");
      window.location.href = "/login";
    }

    if (status === 403) {
      // Acceso prohibido (checkRole)
      console.warn("Acceso denegado por falta de permisos (403).");
      // No redirigir al login aquí
    }

    return Promise.reject(error);
  }
);

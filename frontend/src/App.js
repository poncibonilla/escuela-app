import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Main from "./layout/Main";
import Dashboard from "./pages/Dashboard";
import EstudianteList from "./pages/estudiantes/EstudianteList";
import CursoList from "./pages/cursos/CursoList";
import ProfesorList from "./pages/profesores/ProfesorList";
import Login from "./pages/auth/Login";
import PrivateRoute from "./routes/PrivateRoute";
import Register from "./pages/auth/Register";
import Perfil from "./pages/perfil/Perfil";
import UsuarioList from "./pages/usuarios/UsuarioList";
import RolesList from "./pages/roles/RolesList";
import PermisosList from "./pages/permisos/PermisosList";
import AsignarPermisos from "./pages/permisos/AsignarPermisos";
import ModalidadList from "./pages/modalidades/ModalidadList";
import AsignaturaList from "./pages/asignaturas/AsignaturaList";
import GestionAcademicaList from "./pages/gestion/GestionAcademicaList";
import TipoEvaluacionList from "./pages/tipoevaluacion/TipoEvaluacionList";


function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<PrivateRoute />}>
          <Route path="/" element={<Main />}>
            <Route index element={<Dashboard />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="usuarios" element={<UsuarioList />} />
            <Route path="/roles" element={<RolesList />} />
            <Route path="/permisos" element={<PermisosList />} />
            <Route path="/asignar-permisos" element={<AsignarPermisos />} />
            <Route path="estudiantes" element={<EstudianteList />} />
            <Route path="cursos" element={<CursoList />} />
            <Route path="profesores" element={<ProfesorList />} />
            <Route path="perfil" element={<Perfil />} />
            <Route path="usuarios" element={<Perfil />} />
            <Route path="modalidades" element={<ModalidadList />} />
            <Route path="asignaturas" element={<AsignaturaList />} />
            <Route path="gestion-academica" element={<GestionAcademicaList />} />
            <Route path="tipo-evaluacion" element={<TipoEvaluacionList />} />
          </Route>
        </Route>
      </Routes>
    </Router>
  );
}

export default App;

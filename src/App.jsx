import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useContext, useEffect } from "react";

import Login from "./pages/Login";
import Consultas from "./pages/Consultas";
import NovaConsulta from "./pages/NovaConsulta";
import EditarConsulta from "./pages/EditarConsulta";
import Dashboard from "./pages/Dashboard";

import Layout from "./components/Layout";
import PrivateRoute from "./components/PrivateRoute";

import Loader from "./components/Loader";

import { UIContext } from "./components/UIContext";
import { setupInterceptors } from "./services/apiInterceptor";

function App() {
  const { loading, message, setLoading, setMessage } = useContext(UIContext);

  // ativa interceptors globais do axios
  useEffect(() => {
    setupInterceptors(setLoading, setMessage);
  }, []);

  return (
    <>
      {/* LOADER GLOBAL */}
      {loading && <Loader />}

      {/* FEEDBACK GLOBAL */}
      {message && <Toast message={message} />}

      <BrowserRouter>
        <Routes>
          {/* LOGIN */}
          <Route path="/" element={<Login />} />

          {/* SISTEMA PROTEGIDO */}
          <Route
            element={
              <PrivateRoute>
                <Layout />
              </PrivateRoute>
            }
          >
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/consultas" element={<Consultas />} />
            <Route path="/nova-consulta" element={<NovaConsulta />} />
            <Route path="/editar/:id" element={<EditarConsulta />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

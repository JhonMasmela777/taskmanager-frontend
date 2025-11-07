import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import CrearUsuario from "./pages/CrearUsuario";
import ListaUsuarios from "./pages/ListaUsuarios";
import CrearProyecto from "./pages/CrearProyecto";

function App() {
    return (
        <Router>
            <nav className="bg-blue-700 text-white p-4 flex justify-center space-x-6">
                <Link to="/crear-usuario" className="hover:underline">Crear Usuario</Link>
                <Link to="/lista-usuarios" className="hover:underline">Lista Usuarios</Link>
                <Link to="/crear-proyecto" className="hover:underline">Crear Proyecto</Link>
            </nav>

            <Routes>
                <Route path="/crear-usuario" element={<CrearUsuario />} />
                <Route path="/lista-usuarios" element={<ListaUsuarios />} />
                <Route path="/crear-proyecto" element={<CrearProyecto />} />
            </Routes>
        </Router>
    );
}

export default App;

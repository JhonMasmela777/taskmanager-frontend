import React, { useState } from "react";
import { crearUsuario } from "../services/UsuarioService";


const CrearUsuario = () => {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [rol, setRol] = useState("");
    const [telefono, setTelefono] = useState("");
    const [contraseña, setContraseña] = useState("");
    const [mensaje, setMensaje] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const nuevoUsuario = {
                nombre,
                email,
                rol,
                telefono,
                contraseña,
            };

            await crearUsuario(nuevoUsuario);
            setMensaje("✅ Usuario creado exitosamente");
            setNombre("");
            setEmail("");
            setRol("");
            setTelefono("");
            setContraseña("");
        } catch (error) {
            console.error("Error al crear usuario:", error);
            setMensaje("❌ Error al crear usuario");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4 text-center">Crear Usuario</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    placeholder="Rol"
                    value={rol}
                    onChange={(e) => setRol(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />
                <input
                    type="text"
                    placeholder="Teléfono"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={contraseña}
                    onChange={(e) => setContraseña(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Crear Usuario
                </button>
            </form>

            {mensaje && (
                <p className="mt-4 text-center text-sm font-semibold">{mensaje}</p>
            )}
        </div>
    );
};

export default CrearUsuario;

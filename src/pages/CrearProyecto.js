import React, { useState } from "react";
import { crearProyecto } from "../services/ProyectoService";

const CrearProyecto = () => {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [estado, setEstado] = useState("EN_PROGRESO");
    const [mensaje, setMensaje] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const nuevoProyecto = { nombre, descripcion, estado };
            await crearProyecto(nuevoProyecto);
            setMensaje("✅ Proyecto creado exitosamente");
            setNombre("");
            setDescripcion("");
            setEstado("EN_PROGRESO");
        } catch (error) {
            console.error("Error al crear proyecto:", error);
            setMensaje("❌ Error al crear proyecto");
        }
    };

    return (
        <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-xl shadow-md">
            <h2 className="text-xl font-bold mb-4 text-center">Crear Proyecto</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nombre del proyecto"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                    required
                />
                <textarea
                    placeholder="Descripción"
                    value={descripcion}
                    onChange={(e) => setDescripcion(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                />
                <select
                    value={estado}
                    onChange={(e) => setEstado(e.target.value)}
                    className="w-full mb-3 p-2 border rounded"
                >
                    <option value="EN_PROGRESO">En progreso</option>
                    <option value="COMPLETADO">Completado</option>
                    <option value="PENDIENTE">Pendiente</option>
                </select>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Crear Proyecto
                </button>
            </form>
            {mensaje && <p className="mt-4 text-center font-semibold">{mensaje}</p>}
        </div>
    );
};

export default CrearProyecto;

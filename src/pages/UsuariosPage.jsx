import { useEffect, useState } from "react";
import { getUsuarios } from "../services/UsuarioService";

function UsuariosPage() {
    const [usuarios, setUsuarios] = useState([]);

    useEffect(() => {
        getUsuarios().then(res => {
            console.log("Usuarios recibidos:", res.data);
            setUsuarios(res.data);
        });
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h2>👤 Lista de Usuarios</h2>
            <table border="1" cellPadding="10">
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre</th>
                    <th>Email</th>
                </tr>
                </thead>
                <tbody>
                {usuarios.map(u => (
                    <tr key={u.id}>
                        <td>{u.id}</td>
                        <td>{u.nombre}</td>
                        <td>{u.email}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}

export default UsuariosPage;

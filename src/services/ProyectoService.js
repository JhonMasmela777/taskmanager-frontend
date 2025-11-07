import axios from "axios";

const API_URL = "http://localhost:8080/api/proyectos";

export const getProyectos = () => axios.get(API_URL);
export const crearProyecto = (proyecto) => axios.post(API_URL, proyecto);

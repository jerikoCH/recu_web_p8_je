 import axios from 'axios'

 
 const obtenerCompleto = async(id) => {
    const respuesta = await axios.get(`http://localhost:8081/api/matricula/v1/estudiantes/${id}/completo`);
    return respuesta;
 }


 //fachada

 export const obtenerCompletoFachada = async(id) => {
    return await obtenerCompleto(id);
 }
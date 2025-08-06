import axios from 'axios'

//public Response buscarTodos(@Context UriInfo info)
const obtener = async () => {
    const respuesta = axios.get('http://localhost:8081/api/matricula/v1/estudiantes');
    return (await respuesta).data;
} 


const eliminarPorId = (id) =>{
    const respuesta= axios.delete(`http://localhost:8081/api/matricula/v1/estudiantes/${id}`)
    return respuesta;
} 

//fachada
export const obtenerFachada = async () => {
   return  await obtener();
} 

export const eliminarPorIdFachada = async (id) =>{
    await eliminarPorId(id);
} 


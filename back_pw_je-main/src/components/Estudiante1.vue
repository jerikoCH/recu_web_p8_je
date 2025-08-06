<template>
  <div class="container">
    <button @click="obtener()">Consultar</button>
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Cedula</th>
          <th>Accion</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="estudiante in estudiantes" :key="estudiante.id">
          <td>{{ estudiante.nombre }}</td>
          <td>{{ estudiante.cedula }}</td>
          <td>
            <button @click="visualizar(estudiante.id)">Visualizar</button>
          </td>
        </tr>
      </tbody>
    </table>
    <EstudianteCompleto v-if="estudianteSeleccionado" :estudiante="estudianteSeleccionado" />
  </div>
</template>

<script>
import { obtenerFachada, eliminarPorIdFachada } from "../Clients/EstudianteResumen";
import { obtenerCompletoFachada } from "../Clients/EstudianteCompleto";
import EstudianteCompleto from "./EstudianteCompleto.vue";
import EstudianteIngreso from "./EstudianteIngreso.vue";
import axios from 'axios';

export default {
  components: { 
    EstudianteCompleto,
    EstudianteIngreso
  },

  data() {
    return {
      estudiantes: [],
      estudianteSeleccionado: null,
    };
  },

  methods: {
    async obtener() {
      try {
        const response = await axios.get('http://localhost:8081/api/matricula/v1/estudiantes');
        this.estudiantes = response.data;
      } catch (error) {
        console.error("Error al obtener los estudiantes:", error);
      }
    },

    async visualizar(id) {
      const response = await obtenerCompletoFachada(id);
      this.estudianteSeleccionado = response.data;
    },

    async borrar(id){
        await eliminarPorIdFachada(id);
         this.obtener();
    },
  },
};
</script>
<style>
.container {
  background: #ffffff;
  border: 1px solid;
  border-radius: 12px;
  max-width: 800px;
  margin: 50px auto;
  padding: 10px;
}
label {
  display: block;
  color: #333;
  text-align: left;
}
input {
  background: #4e91f9;
  color: #fff;
  width: 80%;
  border-radius: 8px;
  margin-bottom: 20px;
  border: 1px solid #ddd;
  padding: 20px 85px;
}
button {
  background: #313bb9;
  color: #fff;
  padding: 12px 20px;
  border: none;
  border-radius: 8px;
  font-size: 15px;
  cursor: pointer;
  width: 100px;
}
ul {
  list-style: none;
  margin-top: 50px;
}
li {
  background: #dba237;
  padding: 15px;
  border-radius: 8px;
  margin-top: 15px;
  color: #333;
  font-size: 20px;
}
table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  font-size: 0.95rem;
  background-color: #fff;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  border-radius: 8px;
  overflow: hidden;
}
thead {
  background-color: #f4f6f8;
  align-content: center;
}
thead th {
  text-align: center;
  padding: 15px;
  color: #333;
  font-weight: 600;
  border-bottom: 2px solid #e3e6ea;
}
tbody tr {
  transition: background-color 0.2s;
}
tbody tr:nth-child(even) {
  background-color: #f9fafb;
}
tbody tr:hover {
  background-color: #eef3f9;
}
tbody td {
  padding: 15px;
  border-bottom: 1px solid #e3e6ea;
  color: #444;
}
</style>
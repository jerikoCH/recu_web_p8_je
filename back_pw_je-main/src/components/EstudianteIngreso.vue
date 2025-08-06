<template>
  <div>
    <div v-if="exito" class="mensaje-exito">
      {{ mensajeExito }}
    </div>
    <form class="form-ingreso" @submit.prevent="enviarFormulario">
      <div>
        <label for="nombre">Nombre:</label>
        <input type="text" id="nombre" v-model="nombre" required />
      </div>
      <div>
        <label for="apellido">Apellido:</label>
        <input type="text" id="apellido" v-model="apellido" required />
      </div>
      <div>
        <label for="cedula">Cédula:</label>
        <input type="text" id="cedula" v-model="cedula" required />
      </div>
      <div>
        <label for="fechaNacimiento">Fecha de Nacimiento:</label>
        <input type="date" id="fechaNacimiento" v-model="fechaNacimiento" required />
      </div>
      <div>
        <label for="genero">Género:</label>
        <select id="genero" v-model="genero" required>
          <option value="">Seleccione</option>
          <option value="Femenino">Femenino</option>
          <option value="Masculino">Masculino</option>
        </select>
      </div>
      <button type="submit">Ingresar</button>
    </form>
  </div>
</template>

<script>
export default {
  data() {
    return {
      nombre: '',
      apellido: '',
      cedula: '',
      fechaNacimiento: '',
      genero: '',
      exito: false,
      mensajeExito: ''
    };
  },
  methods: {
    async enviarFormulario() {
      const estudiante = {
        nombre: this.nombre,
        apellido: this.apellido,
        cedula: this.cedula,
        fechaNacimiento: this.fechaNacimiento,
        genero: this.genero
      };
      try {
        const response = await fetch('http://localhost:8081/api/matricula/v1/estudiantes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(estudiante)
        });
        if (!response.ok) {
          throw new Error('Error al insertar estudiante');
        }
        this.nombre = '';
        this.apellido = '';
        this.cedula = '';
        this.fechaNacimiento = '';
        this.genero = '';
        this.mensajeExito = 'Estudiante ingresado correctamente';
        this.exito = true;
        setTimeout(() => {
          this.exito = false;
        }, 10000);
      } catch (error) {
        this.mensajeExito = error.message;
        this.exito = true;
        setTimeout(() => {
          this.exito = false;
        }, 10000);
      }
    }
  }
}
</script>

<style>

.form-ingreso {
  max-width: 400px;
  margin: 30px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 8px;
  background: #fafafa;
}
.form-ingreso div {
  margin-bottom: 15px;
}
.form-ingreso label {
  display: block;
  margin-bottom: 5px;
  font-weight: 500;
}
.form-ingreso input,
.form-ingreso select {
  width: 100%;
  padding: 8px;
  border: 1px solid #bbb;
  border-radius: 4px;
  box-sizing: border-box;
}
.form-ingreso button {
  width: 100%;
  padding: 10px;
  background: #1976d2;
  color: #fff;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  cursor: pointer;
}
.form-ingreso button:hover {
  background: #1565c0;
}
 .mensaje-exito {
   background: #43a047;
   color: #fff;
   padding: 12px;
   border-radius: 6px;
   margin-bottom: 18px;
   text-align: center;
   font-size: 16px;
   font-weight: 500;
   box-shadow: 0 2px 8px rgba(67,160,71,0.08);
   transition: opacity 0.3s;
 }
</style>
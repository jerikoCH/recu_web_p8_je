<template>
  <div v-if="estudiante" class="container">
    <form class="form-ingreso">
      <div>
        <label for="nombre">Nombre</label>
        <input v-model="estudiante.nombre" type="text" id="nombre" disabled />
      </div>
      <div>
        <label for="apellido">Apellido</label>
        <input v-model="estudiante.apellido" type="text" id="apellido" disabled />
      </div>
      <div>
        <label for="cedula">Cédula</label>
        <input v-model="estudiante.cedula" type="text" id="cedula" disabled />
      </div>
      <div>
        <label for="fechaNacimiento">Fecha Nacimiento</label>
        <input v-model="estudiante.fechaNacimiento" type="date" id="fechaNacimiento" disabled />
      </div>
      <div>
        <label for="genero">Género</label>
        <input v-model="estudiante.genero" type="text" id="genero" disabled />
      </div>
    </form>
  </div>
</template>

<script>
export default {
    props: ['estudiante']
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
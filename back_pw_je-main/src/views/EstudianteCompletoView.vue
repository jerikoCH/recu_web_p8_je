<template>
<EstudianteIngreso/>
    <Estudiante1/>
    <EstudianteCompleto/>
    
</template>

<script>
import Estudiante1 from "../components/Estudiante1.vue";
import EstudianteCompleto from "../components/EstudianteCompleto.vue";
import EstudianteIngreso from "../components/EstudianteIngreso.vue";
export default {
  components: {
    EstudianteIngreso,
    Estudiante1,EstudianteCompleto

    
    
  },
};
</script>

<style>
</style>
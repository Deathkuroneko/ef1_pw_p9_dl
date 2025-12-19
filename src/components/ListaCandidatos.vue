<template>
    <div id="tabla-container">
        <h2>Lista de Candidatos</h2>

        <table border="1">
        <tr>
            <th>Título</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>Correo Electronico</th>
            <th>Codigo Postal</th>
        </tr>

        <tr v-for="(candidato , llave) in candidatos" :key="llave">
            <td>{{ candidato.titulo }}</td>
            <td>{{ candidato.nombre }}</td>
            <td>{{ candidato.apellido }}</td>
            <td>{{ candidato.atributo5 }}</td>
            <td>{{ candidato.atributo6 }}</td>
        </tr>
        </table>
    </div>
</template>

<script>

export default {
  name: 'ListaCandidatos',

  props: {
    candidatos: {
      type: Array,
      required: true
    }
  },

}
</script>

<style>

  #tabla-container {
    display: flex;
    flex-direction: column;
    align-items: center;
  }
  table {
    width: 80%;
    border-collapse: collapse;
    margin-top: 20px;
    color: blue;
  }

  th, td{
    padding: 10px;
  }

</style>
<template>
<div id="formulario-container">
    <h2>Candidatos</h2>

        <!-- Formulario de búsqueda -->
        <form @submit.prevent="buscar">
        <div id = "foto-container">
        <p>Fotografía:</p>
        <img v-if="form.foto" :src="form.foto" width="120" />
        </div>
        <label for="id_titulo">Titulo</label>
        <input id="id_titulo" v-model="form.titulo" placeholder="Ingrese Título" />
        <label for="id_nombre">Nombre</label>
        <input id="id_nombre" v-model="form.nombre" placeholder="Ingrese Nombre" />
        <label for="id_apellido">Apellido</label>
        <input id="id_apellido" v-model="form.apellido" placeholder="Ingrese Apellido" />
        <label for="id_email">Correo Electronico</label>
        <input id="id_email" v-model="form.atributo5" placeholder="Ingrese Atributo 5" />
        <label for="id_postcode">Codigo Postal</label>
        <input id="id_postcode" v-model="form.atributo6" placeholder="Ingrese Atributo 6" />

        <!-- botones -->
        <div id="boton-container">
            <button type="submit">Buscar</button>
            <button type="button" @click="agregar">Agregar</button>
        </div>
        </form>
    </div>
</template>

<script>
import { obtenerCandidato } from '../clients/RandomUserApi.js';

export default {
    name: 'BuscarCandidato',

    emits: ['agregar-candidato'],

    data() {
        return {
        form: {
            foto: '',
            titulo: '',
            nombre: '',
            apellido: '',
            atributo5: '',
            atributo6: ''
        }
        };
    },

    methods: {
        async buscar() {
        const data = await obtenerCandidato();

        this.form.foto = data[0].picture.large;
        this.form.titulo = data[0].name.title;
        this.form.nombre = data[0].name.first;
        this.form.apellido = data[0].name.last;
        this.form.atributo5 = data[0].email;
        this.form.atributo6 = data[0].location.postcode;
        },

        agregar() {
        this.$emit('agregar-candidato', {
            titulo: this.form.titulo,
            nombre: this.form.nombre,
            apellido: this.form.apellido,
            atributo5: this.form.atributo5,
            atributo6: this.form.atributo6
        });
        }
    }
}
</script>

<style scoped>
    form {
    display: flex;
    flex-direction: column;
    max-width: 300px;
    border: 2px solid blue;
    padding: 10px 10px 10px 10px;
    border-radius: 10px;
    }

    #foto-container {
    display: flex;
    flex-direction: row;
    align-items: center;
    }

    #formulario-container {
        display: flex;
        flex-direction: column;
        align-items: center;
    }

    #boton-container {
        display: flex;
        flex-direction: row;
        justify-content: center;
        padding: 15px 0px 0px 0px;
        gap: 30px;
    }

    label{
        margin-top: 10px;
        color: blue;
    }
    input {
        border-radius: 5px;
        border: 1px solid blue;
    }

    button{
        color: white;
        background: blue;
        border-radius: 5px;
    }

    h2, p{
        color: blue;
    }
</style>

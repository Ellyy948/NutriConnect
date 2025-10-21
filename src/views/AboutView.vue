<script setup>
import { ref, onMounted } from 'vue'
import aboutInfo from '../assets/json/aboutInfo.json'

const aboutData = ref({})

onMounted(() => {
    aboutData.value = aboutInfo
})

</script>


<template>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 offset-md-2">
                <h1>{{ aboutData.title }}</h1>
                <p>{{ aboutData.description }}</p>
                <h2>{{ aboutData.teamTitle }}</h2>
                <p>{{ aboutData.teamDescription }}</p>
                <h2>{{ aboutData.contactTitle }}</h2>
                <p>{{ aboutData.contactDescription }} <router-link to="/emailform">Send us a message.</router-link></p>

            </div>
        </div>
    </div>

</template>
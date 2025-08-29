<script setup>
const props = defineProps({
    imgSrc: {
        type: String,
        default: 'https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-registration/img4.webp'
    },
    imgAlt: {
        type: String,
        default: 'Sample photo'
    }
})

</script>

<template>
    <img
        :src="imgSrc"
        :alt="imgAlt"
        class="img-fluid register-image"
    />
</template>

<style scoped>
.register-image {
    border-top-left-radius: .25rem; 
    border-bottom-left-radius: .25rem;
}
</style>
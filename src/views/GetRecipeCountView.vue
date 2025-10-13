<template>
    <div id="app" class="container mt-5 text-center">
        <h1>Recipe Counter</h1>
        <button @click="getrecipeCount">Get Recipe Count</button>
        <p v-if="count !== null">Total number of recipes: {{ count }}</p>
        <p v-if="error">{{ error }}</p>
    </div>
</template>

<script>
import axios from 'axios'

export default {
    data() {
        return {
            count: null,
            error: null
        }
    },
    methods: {
        async getrecipeCount() {
            try {
                const response = await axios.get('https://us-central1-yushu-nutriconnect-c4209.cloudfunctions.net/countrecipes')
                this.count = response.data.count
                this.error = null
            } catch (error) {
                console.error('Error fatching recipe count:', error)
                this.error = error
                this.count = null
            }
        }
    }
}

</script>
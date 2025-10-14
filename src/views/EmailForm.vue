<template>
    <div class="container mt-5">
        <h2>Send Us A Message</h2>
        <form @submit.prevent="sendEmail">
            <div class="mb-3">
                <label>Enter your email</label>
                <input type="email" v-model="email.to" class="form-control" required />
            </div>
            <div class="mb-3">
                <label>Subject:</label>
                <input type="text" v-model="email.subject" class="form-control" required />
            </div>
            <div class="mb-3">
                <label>Message:</label>
                <textarea v-model="email.text" class="form-control" rows="4" required></textarea>
            </div>
            <div class="mb-3">
                <label>Attachment:</label>
                <input type="file" @change="handleFileUpload" class="form-control" />
            </div>
            <button type="submit" class="btn btn-primary">Send Message</button>
        </form>

        <div v-if="status" class="alert alert-info mt-3">{{ status }}</div>
    </div>
</template>

<script setup>
import { ref } from 'vue'

const email = ref({
    to: '',
    subject: '',
    text: '',
    attachment: null
})
const status = ref('')

const handleFileUpload = (event) => {
    const file = event.target.files[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = () => {
        email.value.attachment = {
            filename: file.name,
            type: file.type,
            content: reader.result.split(',')[1] // base64 data
        }
    }
    reader.readAsDataURL(file)
}

const sendEmail = async () => {
    try {
        status.value = 'Sending...'
        const res = await fetch("https://us-central1-yushu-nutriconnect-c4209.cloudfunctions.net/sendEmail", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(email.value)
        })
        const result = await res.json()
        status.value = result.message || result.error
    } catch (err) {
        console.error(err)
        status.value = 'Error sending email.'
    }
}
</script>
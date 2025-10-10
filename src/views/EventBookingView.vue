<template>
    <div class="container mt-5">
        <h2 class="mb-4 text-center">What's On & Tickets</h2>
        <div class="row">
            <div v-for="event in events" :key="event.id" class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">{{ event.companyName }}</h5>
                        <p class="card-text">
                            <strong>Date:</strong> {{ event.datetime }}<br>
                            <strong>Location:</strong> {{ event.streetAddress }}, {{ event.country }}
                        </p>
                        <div id="mapbox-{{ event.id }}" class="mb-2" style="height: 200px;"></div>
                        <button class="btn btn-primary w-100" @click="bookEvent(event)">Book Ticket</button>
                    </div>
                </div>
            </div>
        </div>
        <div v-if="bookingMsg" class="alert alert-success mt-3 text-center">{{ bookingMsg }}</div>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue'
import eventsData from '../assets/mock_data/event_info.json'
import mapboxgl from 'mapbox-gl'

const events = ref(eventsData)
const bookingMsg = ref('')

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

const renderMap = (event) => {
    const mapId = `mapbox-${event.id}`
    const container = document.getElementById(mapId)
    if (!container) return
    const map = new mapboxgl.Map({
        container: mapId,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [event.longitude, event.latitude],
        zoom: 12
    })
    new mapboxgl.Marker().setLngLat([event.longitude, event.latitude]).addTo(map)
}

onMounted(async () => {
    await nextTick()
    events.value.forEach(event => renderMap(event))
})

const bookEvent = async (event) => {
    // Call backend to send email (see Step 4)
    const userEmail = localStorage.getItem('userEmail') // or get from auth
    try {
        const res = await fetch('https://us-central1-yushu-nutriconnect-c4209.cloudfunctions.net/sendEmail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                to: userEmail,
                subject: `Your Ticket for ${event.companyName}`,
                text: `Thank you for booking!\n\nEvent: ${event.companyName}\nDate: ${event.datetime}\nLocation: ${event.streetAddress}, ${event.country}`,
                attachmentBase64: '', // Optional: add ticket PDF as base64
                attachmentFilename: ''
            })
        })
        const data = await res.json()
        bookingMsg.value = data.success ? 'Booking successful! Confirmation email sent.' : 'Booking failed.'
    } catch (err) {
        bookingMsg.value = 'Booking failed. Please try again.'
    }
}
</script>
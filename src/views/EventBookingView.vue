<template>
    <div class="container mt-5">
        <h2 class="mb-4 text-center">WHAT'S ON</h2>

        <!-- Search Bar -->
        <div class="mb-4 text-center">
            <input v-model="searchQuery" type="text" class="form-control w-50 mx-auto"
                placeholder="Search events by name or description..." />
        </div>

        <!-- Event Grid -->
        <div class="row">
            <div v-for="event in paginatedEvents" :key="event.id" class="col-md-6 col-lg-4 mb-4">
                <div class="card h-100 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">{{ event.topic }}</h5>
                        <p class="card-text">
                            <strong>Description:</strong>
                            <span class="desc">{{ event.shortDescription }}</span><br />
                            <strong>Date:</strong> {{ event.datetime }}<br />
                            <strong>Location:</strong>
                            {{ event.streetAddress }}, {{ event.country }}
                        </p>
                        <!-- <div :id="'mapbox-' + event.id" class="mb-2" style="height: 200px"></div> -->
                        <div class="d-flex flex-column gap-2">
                            <button class="btn btn-primary w-100" @click="goToBookEvent(event)">
                                Book Event
                            </button>
                            <!-- <button class="btn btn-primary w-100" @click="bookEvent(event)">
                                Book Event
                            </button> -->
                            <!-- <button class="btn btn-outline-secondary w-100" @click="viewEventDetail(event)">
                                Show More
                            </button> -->
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <!-- Pagination -->
        <div class="mt-4 text-center">
            <button class="btn btn-outline-primary me-2" :disabled="currentPage === 1" @click="currentPage--">
                Prev
            </button>
            <span>Page {{ currentPage }} of {{ totalPages }}</span>
            <button class="btn btn-outline-primary ms-2" :disabled="currentPage === totalPages" @click="currentPage++">
                Next
            </button>
        </div>

        <!-- Booking Message -->
        <div v-if="bookingMsg" class="alert alert-success mt-3 text-center">
            {{ bookingMsg }}
        </div>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { db } from '@/firebase/init.js'
import { getAuth } from 'firebase/auth'
import { collection, getDocs } from 'firebase/firestore'
import mapboxgl from 'mapbox-gl'
import mockEvents from '@/assets/mock_data/event_info.json'

const events = ref([])
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 9
const bookingMsg = ref('')
const router = useRouter()
const activeMaps = ref([])

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

// Fetch Firestore + mock data
const fetchEvents = async () => {
    const snapshot = await getDocs(collection(db, 'Events'))
    const firestoreEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
    // events.value = [...mockEvents, ...firestoreEvents]
    // events.value = mockEvents
    events.value = firestoreEvents
}

// Search Filter
const filteredEvents = computed(() => {
    if (!searchQuery.value.trim()) return events.value
    const q = searchQuery.value.toLowerCase()
    return events.value.filter(
        e =>
            e.topic.toLowerCase().includes(q) ||
            e.shortDescription.toLowerCase().includes(q) ||
            e.companyName?.toLowerCase().includes(q)
    )
})

// Pagination
const totalPages = computed(() => Math.ceil(filteredEvents.value.length / itemsPerPage))
const paginatedEvents = computed(() => {
    const start = (currentPage.value - 1) * itemsPerPage
    return filteredEvents.value.slice(start, start + itemsPerPage)
})

// Map render
const renderMap = (event) => {
    const mapId = `mapbox-${event.id}`;
    const container = document.getElementById(mapId);
    if (!container) return;

    // Clear previous map container content
    container.innerHTML = '';

    // Create new map
    const map = new mapboxgl.Map({
        container: mapId,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [event.longitude, event.latitude],
        zoom: 12
    });

    new mapboxgl.Marker().setLngLat([event.longitude, event.latitude]).addTo(map);

    // Save map reference for cleanup
    activeMaps.value.push(map);
};

onMounted(async () => {
    await fetchEvents()
    await nextTick()
    paginatedEvents.value.forEach(event => renderMap(event))
})

// Re-render maps on pagination change
watch([paginatedEvents], async () => {
    await nextTick()
    paginatedEvents.value.forEach(event => renderMap(event))
})

// Booking
const goToBookEvent = (event) => {
    const auth = getAuth()
    const user = auth.currentUser

    if (!user) {
        alert('Please log in first to book events.')
        return
    }

    // Navigate to BookEventView with eventId as param
    router.push({ name: 'BookEvent', params: { id: event.id } })
}
// const bookEvent = async event => {
//     const userEmail = localStorage.getItem('userEmail')
//     try {
//         const res = await fetch('https://us-central1-yushu-nutriconnect-c4209.cloudfunctions.net/sendEmail', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify({
//                 to: userEmail,
//                 subject: `Your Ticket for ${event.companyName}`,
//                 text: `Thank you for booking!\n\nEvent: ${event.companyName}\nDate: ${event.datetime}\nLocation: ${event.streetAddress}, ${event.country}`
//             })
//         })
//         const data = await res.json()
//         bookingMsg.value = data.success ? 'Booking successful! Confirmation email sent.' : 'Booking failed.'
//     } catch {
//         bookingMsg.value = 'Booking failed. Please try again.'
//     }
// }

// Navigate to details page
// const viewEventDetail = event => {
//     router.push({ name: 'event-detail', params: { id: event.id } })
// }
</script>

<style scoped>
.card {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.card-body {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

/* Ensure all titles align */
.card-title {
    min-height: 48px;
    /* Adjust for 2 lines */
    display: -webkit-box;
    -webkit-line-clamp: 2;
    /* max 2 lines */
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.3;
}

/* Keep description height uniform */
.card-text {
    flex: 1;
}

.card-text strong {
    font-weight: 600;
}

.card-text .desc {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    /* max 2 lines visible */
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 38px;
    /* keeps consistent height even for short desc */
}
</style>
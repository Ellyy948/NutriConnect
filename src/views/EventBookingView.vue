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
                        <div :id="'mapbox-' + event.id" class="mb-2" style="height: 200px"></div>
                        <div class="d-flex flex-column gap-2">
                            <button class="btn btn-primary w-100" @click="goToBookEvent(event)">
                                Book Event
                            </button>
                            <button class="btn btn-outline-secondary w-100" @click="viewEventDetail(event)">
                                Show More
                            </button>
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

const events = ref([])
const searchQuery = ref('')
const currentPage = ref(1)
const itemsPerPage = 9
const bookingMsg = ref('')
const router = useRouter()
const activeMaps = ref([])

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN

// Fetch Firestore
const fetchEvents = async () => {
    const snapshot = await getDocs(collection(db, 'Events'))
    const firestoreEvents = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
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

    container.innerHTML = '';

    const map = new mapboxgl.Map({
        container: mapId,
        style: 'mapbox://styles/mapbox/streets-v11',
        center: [event.longitude, event.latitude],
        zoom: 12
    });

    new mapboxgl.Marker().setLngLat([event.longitude, event.latitude]).addTo(map);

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

    router.push({ name: 'BookEvent', params: { id: event.id } })
}

const viewEventDetail = event => {
    router.push({ name: 'event-detail', params: { id: event.id } })
}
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

.card-title {
    min-height: 48px;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    line-height: 1.3;
}

.card-text {
    flex: 1;
}

.card-text strong {
    font-weight: 600;
}

.card-text .desc {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
    min-height: 38px;
}
</style>
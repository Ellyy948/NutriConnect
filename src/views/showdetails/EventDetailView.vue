<template>
    <div class="container mt-5" v-if="event">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2 class="fw-bold">{{ event.topic }}</h2>
            <button class="btn btn-outline-secondary" @click="goBack">
                ← Back to Events
            </button>
        </div>

        <p><strong>Date & Start Time:</strong> {{ event.datetime }}</p>
        <p><strong>Duration:</strong> {{ event.duration }} Hour</p>
        <p><strong>Location:</strong> {{ event.streetAddress }}, {{ event.country }}</p>
        <p><strong>Description:</strong> {{ event.shortDescription }}</p>

        <div id="mapbox-event-detail" style="height: 400px;"></div>
    </div>

    <div v-else class="text-center mt-5">
        <div class="spinner-border text-primary" role="status">
            <span class="visually-hidden">Loading...</span>
        </div>
        <p class="mt-3 text-muted">Loading event details...</p>
    </div>
</template>

<script setup>
import { ref, onMounted, nextTick } from "vue";
import { useRoute, useRouter } from "vue-router";
import { getFirestore, doc, getDoc } from "firebase/firestore";
import mapboxgl from "mapbox-gl";

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;

const route = useRoute();
const router = useRouter();
const event = ref(null);
const db = getFirestore();

const goBack = () => {
    router.push("/events");
};

onMounted(async () => {
    const eventId = route.params.id;

    try {
        const docRef = doc(db, "Events", eventId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            event.value = docSnap.data();
            await nextTick();

            const map = new mapboxgl.Map({
                container: "mapbox-event-detail",
                style: "mapbox://styles/mapbox/streets-v11",
                center: [event.value.longitude, event.value.latitude],
                zoom: 13,
            });

            new mapboxgl.Marker()
                .setLngLat([event.value.longitude, event.value.latitude])
                .addTo(map);
        } else {
            console.error("No such event found!");
        }
    } catch (error) {
        console.error("Error fetching event details:", error);
    }
});
</script>

<style scoped>
.container {
    max-width: 900px;
}

#mapbox-event-detail {
    border-radius: 10px;
    overflow: hidden;
    margin-top: 20px;
}
</style>

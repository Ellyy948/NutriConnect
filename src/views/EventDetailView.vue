<template>
    <div class="container mt-5">
        <h2 class="mb-4">{{ event.topic }}</h2>
        <p><strong>Date:</strong> {{ event.datetime }}</p>
        <p><strong>Location:</strong> {{ event.streetAddress }}, {{ event.country }}</p>
        <p><strong>Description:</strong> {{ event.shortDescription }}</p>
        <div id="mapbox-event-detail" style="height:400px;"></div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import mockEvents from '@/assets/mock_data/event_info.json';
import mapboxgl from 'mapbox-gl';

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
const route = useRoute();
const event = ref(null);

onMounted(() => {
    const id = parseInt(route.params.id)
    event.value = mockEvents.find(e => e.id === id);

    if (event.value) {
        const map = new mapboxgl.Map({
            container: 'mapbox-event-detail',
            style: 'mapbox://styles/mapbox/streets-v11',
            center: [event.value.longitude, event.value.latitude],
            zoom: 13
        });
        new mapboxgl.Marker().setLngLat([event.value.longitude, event.value.latitude]).addTo(map);
    }
});
</script>
